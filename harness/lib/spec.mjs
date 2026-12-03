// Loads a problem folder and checks meta.json "harness" and tests.json against
// content/sheet/SCHEMA.md. Used by run.mjs and lint.mjs.
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import vm from "node:vm";
import { parseJson, show, SOLUTION_FILES } from "./common.mjs";
import {
  SpecError, parseType, typeName, checkValue, normalizeValue, nodeClasses, treeInfo, isListType,
} from "./types.mjs";

export const COMPARE_MODES = ["exact", "unordered", "unordered-deep", "float", "validator"];
const IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/;
const FUNCTION_KEYS = ["kind", "method", "params", "returns", "compare", "inplace"];
const DESIGN_KEYS = ["kind", "class", "constructor", "methods", "compare"];

function readJsonFile(file, label, errors) {
  if (!existsSync(file)) {
    errors.push(`${label} is missing`);
    return undefined;
  }
  try {
    return parseJson(readFileSync(file, "utf8"));
  } catch (e) {
    errors.push(`${label} is not valid JSON: ${e.message}`);
    return undefined;
  }
}

function unknownKeys(obj, allowed, label, errors) {
  for (const key of Object.keys(obj)) {
    if (!allowed.includes(key)) errors.push(`${label}: unknown key "${key}" (allowed: ${allowed.join(", ")})`);
  }
}

function parseParams(list, label, errors, allowSpecial) {
  if (list === undefined) return [];
  if (!Array.isArray(list)) {
    errors.push(`${label} should be a list like [{ "name": "nums", "type": "int[]" }]`);
    return null;
  }
  const out = [];
  const names = new Set();
  list.forEach((p, i) => {
    const where = `${label}[${i}]`;
    if (!p || typeof p !== "object" || Array.isArray(p)) {
      errors.push(`${where} should be { "name": ..., "type": ... }`);
      return;
    }
    unknownKeys(p, ["name", "type"], where, errors);
    if (typeof p.name !== "string" || !IDENT.test(p.name)) errors.push(`${where}.name should be an identifier, got ${show(p.name)}`);
    else if (names.has(p.name)) errors.push(`${where}: duplicate parameter name "${p.name}"`);
    names.add(p.name);
    try {
      const type = parseType(p.type);
      if (type.t === "void") throw new SpecError("void is only allowed as a return type");
      if (type.t === "ListNode-ref" || (type.t === "TreeNode-ref" && !type.param)) {
        throw new SpecError(`${type.t} is a return type; for a node parameter use TreeNode-ref:<param>`);
      }
      if (type.special && !allowSpecial) throw new SpecError(`${typeName(type)} is not supported in design classes`);
      out.push({ name: p.name, type });
    } catch (e) {
      errors.push(`${where}.type: ${e.message}`);
    }
  });
  return out.length === list.length ? out : null;
}

function parseReturn(src, label, errors, allowSpecial) {
  try {
    const type = parseType(src);
    if (type.t === "cycle-list") throw new SpecError("cycle-list is a parameter type; return a node with ListNode-ref");
    if (type.t === "TreeNode-ref" && type.param) throw new SpecError("use plain TreeNode-ref as a return type");
    if (type.special && type.t !== "void" && !allowSpecial) throw new SpecError(`${typeName(type)} is not supported in design classes`);
    return type;
  } catch (e) {
    errors.push(`${label}: ${e.message}`);
    return null;
  }
}

// Checks meta.json "harness". Returns a normalized spec, or null when broken.
export function checkHarness(h, { hasValidator }, errors) {
  const label = "meta.json harness";
  if (!h || typeof h !== "object" || Array.isArray(h)) {
    errors.push(`${label} is missing (see "harness" in content/sheet/SCHEMA.md)`);
    return null;
  }
  const before = errors.length;
  const kind = h.kind;
  if (kind !== "function" && kind !== "design") {
    errors.push(`${label}.kind should be "function" or "design", got ${show(kind)}`);
    return null;
  }
  const compare = h.compare === undefined ? "exact" : h.compare;
  if (!COMPARE_MODES.includes(compare)) errors.push(`${label}.compare should be one of ${COMPARE_MODES.join(", ")}, got ${show(compare)}`);
  if (compare === "validator" && !hasValidator) errors.push(`${label}.compare is "validator" but validate.js is missing`);
  if (compare !== "validator" && hasValidator) errors.push(`validate.js exists but ${label}.compare is "${compare}"; set "compare": "validator" or delete validate.js`);

  if (kind === "function") {
    unknownKeys(h, FUNCTION_KEYS, label, errors);
    if (typeof h.method !== "string" || !IDENT.test(h.method)) errors.push(`${label}.method should be the method name, like "twoSum"`);
    const params = parseParams(h.params, `${label}.params`, errors, true);
    const returns = parseReturn(h.returns, `${label}.returns`, errors, true);
    if (!params || !returns) return null;
    const spec = {
      kind, method: h.method, params, returns, compare,
      inplace: -1, listRef: -1, treeParams: [], graphParam: -1, predefine: [],
    };
    const byName = new Map(params.map((p, i) => [p.name, i]));
    params.forEach((p, i) => {
      if (p.type.t === "TreeNode-ref") {
        const target = byName.get(p.type.param);
        if (target === undefined) errors.push(`${label}.params: "${p.name}" refers to "${p.type.param}", which is not a parameter`);
        else if (params[target].type.t !== "TreeNode") errors.push(`${label}.params: "${p.name}" refers to "${p.type.param}", which is not a TreeNode`);
        else p.refIndex = target;
      }
      if (p.type.t === "TreeNode") spec.treeParams.push(i);
      if (spec.listRef === -1 && (p.type.t === "ListNode" || p.type.t === "cycle-list")) spec.listRef = i;
      if (spec.graphParam === -1 && p.type.t === "GraphNode") spec.graphParam = i;
    });
    if (returns.t === "void") {
      if (h.inplace === undefined) errors.push(`${label}: returns is "void", so set "inplace" to the parameter the method changes`);
      else if (!byName.has(h.inplace)) errors.push(`${label}.inplace: "${h.inplace}" is not a parameter name`);
      else {
        spec.inplace = byName.get(h.inplace);
        const t = params[spec.inplace].type.t;
        if (t === "TreeNode-ref" || t === "cycle-list" || t === "GraphNode") errors.push(`${label}.inplace: a ${t} parameter can't be compared after the call`);
      }
    } else if (h.inplace !== undefined) {
      errors.push(`${label}.inplace is only for methods that return "void"`);
    }
    if (returns.t === "ListNode-ref" && spec.listRef === -1) errors.push(`${label}: returns ListNode-ref but no parameter is a ListNode or cycle-list`);
    if (returns.t === "TreeNode-ref" && spec.treeParams.length === 0) errors.push(`${label}: returns TreeNode-ref but no parameter is a TreeNode`);
    const outType = spec.inplace >= 0 ? params[spec.inplace].type : returns;
    if ((compare === "unordered" || compare === "unordered-deep") && !isListType(outType)) {
      errors.push(`${label}.compare "${compare}" needs a list result, but the result type is ${typeName(outType)}`);
    }
    const classes = new Set();
    for (const p of params) nodeClasses(p.type, classes);
    nodeClasses(returns, classes);
    spec.predefine = [...classes].sort();
    return errors.length > before ? null : spec;
  }

  // design
  unknownKeys(h, DESIGN_KEYS, label, errors);
  if (typeof h.class !== "string" || !IDENT.test(h.class)) errors.push(`${label}.class should be the class name, like "LRUCache"`);
  const ctorSrc = Object.hasOwn(h, "constructor") ? h.constructor : [];
  const ctor = parseParams(ctorSrc, `${label}.constructor`, errors, false);
  if (!Array.isArray(h.methods) || h.methods.length === 0) {
    errors.push(`${label}.methods should list the methods, like [{ "name": "get", "params": [...], "returns": "int" }]`);
    return null;
  }
  const methods = {};
  h.methods.forEach((m, i) => {
    const where = `${label}.methods[${i}]`;
    if (!m || typeof m !== "object" || Array.isArray(m)) {
      errors.push(`${where} should be { "name": ..., "params": [...], "returns": ... }`);
      return;
    }
    unknownKeys(m, ["name", "params", "returns"], where, errors);
    if (typeof m.name !== "string" || !IDENT.test(m.name)) {
      errors.push(`${where}.name should be a method name`);
      return;
    }
    if (Object.hasOwn(methods, m.name)) errors.push(`${where}: method "${m.name}" is listed twice`);
    if (m.name === h.class) errors.push(`${where}: "${m.name}" is the class name; the constructor goes in "constructor"`);
    const params = parseParams(m.params, `${where}.params`, errors, false);
    const returns = parseReturn(m.returns, `${where}.returns`, errors, false);
    if (params && returns) methods[m.name] = { name: m.name, params, returns };
  });
  if (compare === "unordered" || compare === "unordered-deep") errors.push(`${label}.compare "${compare}" is not supported for design problems`);
  if (errors.length > before || !ctor) return null;
  return { kind, className: h.class, ctor, methods, compare, predefine: [] };
}

function treeValuesOf(arr) {
  const info = Array.isArray(arr) ? treeInfo(arr) : { values: [] };
  return info.values || [];
}

// Checks tests.json against the spec. Returns tests with normalized expected values.
export function checkTests(spec, tests, errors) {
  if (!Array.isArray(tests)) {
    errors.push("tests.json should be a JSON array of tests");
    return null;
  }
  if (tests.length === 0) errors.push("tests.json has no tests");
  const names = new Set();
  const out = [];
  const before = errors.length;
  const needExpected = spec.compare !== "validator";
  tests.forEach((t, i) => {
    const label = `tests.json test ${i + 1}${t && typeof t.name === "string" ? ` "${t.name}"` : ""}`;
    const err = (m) => errors.push(`${label}: ${m}`);
    if (!t || typeof t !== "object" || Array.isArray(t)) {
      err("should be an object");
      return;
    }
    if (typeof t.name !== "string" || t.name.trim() === "") err('needs a "name"');
    else if (names.has(t.name)) err("duplicate test name");
    names.add(t.name);
    const hasExpected = Object.hasOwn(t, "expected");
    if (needExpected && !hasExpected) err('needs "expected"');

    if (spec.kind === "function") {
      unknownKeys(t, ["name", "args", "expected"], label, errors);
      if (!Array.isArray(t.args)) {
        err(`"args" should be a list with one value per parameter (${spec.params.map((p) => p.name).join(", ")})`);
        return;
      }
      if (t.args.length !== spec.params.length) {
        err(`"args" has ${t.args.length} values but the method takes ${spec.params.length} (${spec.params.map((p) => p.name).join(", ")})`);
        return;
      }
      let ok = true;
      spec.params.forEach((p, k) => {
        const e = checkValue(p.type, t.args[k], `args[${k}]`);
        if (e) {
          err(`${e} (parameter "${p.name}")`);
          ok = false;
        }
      });
      if (!ok) return;
      // TreeNode-ref:<param> values must name a node of that tree, and tree values must be unique.
      spec.params.forEach((p, k) => {
        if (p.type.t !== "TreeNode-ref" || t.args[k] === null || p.refIndex === undefined) return;
        const values = treeValuesOf(t.args[p.refIndex]);
        if (new Set(values.map(String)).size !== values.length) err(`the tree "${spec.params[p.refIndex].name}" has repeated values, so "${p.name}" is ambiguous`);
        else if (!values.some((v) => String(v) === String(t.args[k]))) err(`args[${k}] = ${t.args[k]} (parameter "${p.name}") is not a value in the tree "${spec.params[p.refIndex].name}"`);
      });
      const outType = spec.inplace >= 0 ? spec.params[spec.inplace].type : spec.returns;
      let expected = t.expected;
      if (hasExpected) {
        const e = checkValue(outType, expected, "expected");
        if (e) err(e);
        else if (outType.t === "ListNode-ref" && expected !== null) {
          const src = t.args[spec.listRef];
          const len = Array.isArray(src) ? src.length : src.values.length;
          if (expected >= len) err(`expected = ${expected} but the list has only ${len} nodes (expected is a node index or null)`);
        } else if (outType.t === "TreeNode-ref" && expected !== null) {
          const all = spec.treeParams.flatMap((k) => treeValuesOf(t.args[k]));
          if (!all.some((v) => String(v) === String(expected))) err(`expected = ${expected} is not a value in any input tree`);
        }
        expected = normalizeValue(outType, expected);
      }
      out.push(hasExpected ? { name: t.name, args: t.args, expected } : { name: t.name, args: t.args });
      return;
    }

    // design
    unknownKeys(t, ["name", "ops", "args", "expected"], label, errors);
    if (!Array.isArray(t.ops) || t.ops.length === 0 || !t.ops.every((o) => typeof o === "string")) {
      err(`"ops" should be a list of names starting with "${spec.className}"`);
      return;
    }
    if (t.ops[0] !== spec.className) err(`"ops" should start with the constructor "${spec.className}", got ${show(t.ops[0])}`);
    if (!Array.isArray(t.args) || t.args.length !== t.ops.length) {
      err(`"args" should have one list per op (${t.ops.length} ops)`);
      return;
    }
    if (hasExpected && (!Array.isArray(t.expected) || t.expected.length !== t.ops.length)) {
      err(`"expected" should have one value per op (${t.ops.length} ops); use null for the constructor and void methods`);
      return;
    }
    const expected = hasExpected ? [...t.expected] : undefined;
    t.ops.forEach((op, k) => {
      const where = `call ${k} (${op})`;
      const sig = k === 0 ? { params: spec.ctor, returns: { t: "void" } } : spec.methods[op];
      if (k > 0 && op === spec.className) {
        err(`${where}: the constructor can only be the first op`);
        return;
      }
      if (!sig) {
        err(`${where}: "${op}" is not a method in harness.methods (${Object.keys(spec.methods).join(", ")})`);
        return;
      }
      const a = t.args[k];
      if (!Array.isArray(a) || a.length !== sig.params.length) {
        err(`${where}: args should be a list of ${sig.params.length} value(s), got ${show(a)}`);
        return;
      }
      sig.params.forEach((p, j) => {
        const e = checkValue(p.type, a[j], `${where}: args[${j}]`);
        if (e) err(`${e} (parameter "${p.name}")`);
      });
      if (!hasExpected) return;
      if (sig.returns.t === "void") {
        if (expected[k] !== null) err(`${where}: expected should be null (${k === 0 ? "constructor" : "void method"}), got ${show(expected[k])}`);
      } else {
        const e = checkValue(sig.returns, expected[k], `${where} expected`);
        if (e) err(e);
        else expected[k] = normalizeValue(sig.returns, expected[k]);
      }
    });
    out.push(hasExpected ? { name: t.name, ops: t.ops, args: t.args, expected } : { name: t.name, ops: t.ops, args: t.args });
  });
  return errors.length > before ? null : out;
}

// Loads validate.js as CommonJS (independent of any package.json "type").
export function loadValidator(dir) {
  const file = join(dir, "validate.js");
  const source = readFileSync(file, "utf8");
  const mod = { exports: {} };
  const fn = vm.compileFunction(source, ["module", "exports", "require"], { filename: file });
  fn(mod, mod.exports, createRequire(file));
  if (typeof mod.exports !== "function") {
    throw new Error("validate.js must set module.exports = function (args, output, test) { return true or \"reason\"; }");
  }
  return mod.exports;
}

// Everything run.mjs needs about one problem. `errors` lists problems that stop
// the tests from running at all.
export function loadProblem(dir, slug) {
  const errors = [];
  const meta = readJsonFile(join(dir, "meta.json"), "meta.json", errors);
  const rawTests = readJsonFile(join(dir, "tests.json"), "tests.json", errors);
  const hasValidator = existsSync(join(dir, "validate.js"));
  const spec = meta ? checkHarness(meta.harness, { hasValidator }, errors) : null;
  const tests = spec && rawTests !== undefined ? checkTests(spec, rawTests, errors) : null;
  const sources = {};
  for (const [lang, file] of Object.entries(SOLUTION_FILES)) {
    const path = join(dir, file);
    sources[lang] = existsSync(path) ? readFileSync(path, "utf8") : null;
  }
  let validator = null;
  if (spec && spec.compare === "validator" && hasValidator) {
    try {
      validator = loadValidator(dir);
    } catch (e) {
      errors.push(`validate.js failed to load: ${e.message}`);
    }
  }
  return { slug, dir, meta, spec, tests, sources, validator, errors };
}
