// Spec types from content/sheet/SCHEMA.md: parsing, checking test values and
// the matching type names in each language.
//
// A parsed type is a small object:
//   { t: "int" | "long" | "double" | "bool" | "string" | "char" }
//   { t: "array", of }    for "T[]"
//   { t: "list", of }     for "list<T>"
//   { t: "ListNode" }, { t: "TreeNode" }
//   special types (top level only, never inside a list):
//   { t: "cycle-list" }  { t: "ListNode-ref" }  { t: "TreeNode-ref", param? }
//   { t: "GraphNode" }   { t: "void" }
import { show } from "./common.mjs";

export class SpecError extends Error {}

const SCALARS = new Set(["int", "long", "double", "bool", "string", "char"]);
const SPECIAL = new Set(["void", "cycle-list", "ListNode-ref", "TreeNode-ref", "GraphNode"]);
const KNOWN =
  "int, long, double, bool, string, char, T[], list<T>, ListNode, TreeNode, " +
  "cycle-list, ListNode-ref, TreeNode-ref, TreeNode-ref:<param>, GraphNode, void";

export function parseType(src) {
  if (typeof src !== "string" || src.trim() === "") throw new SpecError("a type must be a non-empty string");
  return parseInner(src.trim(), src);
}

function parseInner(s, whole) {
  if (s.endsWith("[]")) {
    const of = parseInner(s.slice(0, -2).trim(), whole);
    if (of.special) throw new SpecError(`type "${whole}": ${of.t} can't be inside an array`);
    if (of.t === "list") throw new SpecError(`type "${whole}": arrays of lists are not supported, use list<list<...>>`);
    return { t: "array", of };
  }
  const m = /^list\s*<(.+)>$/.exec(s);
  if (m) {
    const of = parseInner(m[1].trim(), whole);
    if (of.special) throw new SpecError(`type "${whole}": ${of.t} can't be inside a list`);
    return { t: "list", of };
  }
  if (SCALARS.has(s) || s === "ListNode" || s === "TreeNode") return { t: s };
  if (SPECIAL.has(s)) return { t: s, special: true };
  const ref = /^TreeNode-ref:([A-Za-z_][A-Za-z0-9_]*)$/.exec(s);
  if (ref) return { t: "TreeNode-ref", param: ref[1], special: true };
  throw new SpecError(`unknown type "${whole}". Known types: ${KNOWN}`);
}

export function typeName(ty) {
  if (ty.t === "array") return `${typeName(ty.of)}[]`;
  if (ty.t === "list") return `list<${typeName(ty.of)}>`;
  if (ty.t === "TreeNode-ref" && ty.param) return `TreeNode-ref:${ty.param}`;
  return ty.t;
}

// The predefined classes a type needs (ListNode, TreeNode, Node).
export function nodeClasses(ty, into = new Set()) {
  switch (ty.t) {
    case "array":
    case "list":
      return nodeClasses(ty.of, into);
    case "ListNode":
    case "cycle-list":
    case "ListNode-ref":
      into.add("ListNode");
      break;
    case "TreeNode":
    case "TreeNode-ref":
      into.add("TreeNode");
      break;
    case "GraphNode":
      into.add("Node");
      break;
    default:
      break;
  }
  return into;
}

export function hasDouble(ty) {
  if (ty.t === "double") return true;
  return (ty.t === "array" || ty.t === "list") && hasDouble(ty.of);
}

export function isListType(ty) {
  return ty.t === "array" || ty.t === "list";
}

// ---------------------------------------------------------------- value checks

const I32_MIN = -(2n ** 31n);
const I32_MAX = 2n ** 31n - 1n;
const I64_MIN = -(2n ** 63n);
const I64_MAX = 2n ** 63n - 1n;

function isInteger(v) {
  return (typeof v === "number" && Number.isInteger(v)) || typeof v === "bigint";
}

function checkInt(v, at, min, max, name) {
  if (!isInteger(v)) return `${at} should be an ${name}, got ${show(v)}`;
  const b = BigInt(v);
  if (b < min || b > max) {
    return name === "int" ? `${at} = ${v} does not fit in a 32-bit int (use the type "long")` : `${at} = ${v} does not fit in 64 bits`;
  }
  return null;
}

// LeetCode reads a tree array level by level: each real node takes the next two
// entries as its children. Returns { values } or { error }.
export function treeInfo(arr) {
  if (arr.length === 0) return { values: [] };
  if (arr[0] === null) return { error: "the first entry (the root) can't be null; use [] for an empty tree" };
  const values = [arr[0]];
  let waiting = 1;
  let i = 1;
  while (waiting > 0 && i < arr.length) {
    waiting--;
    for (let side = 0; side < 2 && i < arr.length; side++, i++) {
      if (arr[i] !== null) {
        waiting++;
        values.push(arr[i]);
      }
    }
  }
  for (let k = i; k < arr.length; k++) {
    if (arr[k] !== null) {
      return {
        error:
          `entry ${k} (${show(arr[k])}) is never used. In LeetCode's level-order form only real nodes ` +
          "get child entries; null positions have no children listed",
      };
    }
  }
  return { values };
}

export function trimTree(arr) {
  let end = arr.length;
  while (end > 0 && arr[end - 1] === null) end--;
  return arr.slice(0, end);
}

function checkTree(v, at) {
  if (!Array.isArray(v)) return `${at} should be a level-order array like [4, 2, 7, null, 3] ([] for an empty tree), got ${show(v)}`;
  for (let i = 0; i < v.length; i++) {
    if (v[i] === null) continue;
    const e = checkInt(v[i], `${at}[${i}]`, I32_MIN, I32_MAX, "int");
    if (e) return `${e} (tree entries are ints or null)`;
  }
  const info = treeInfo(v);
  return info.error ? `${at}: ${info.error}` : null;
}

function checkListValues(v, at) {
  if (!Array.isArray(v)) return `${at} should be an array of node values like [1, 2, 3] ([] for an empty list), got ${show(v)}`;
  for (let i = 0; i < v.length; i++) {
    const e = checkInt(v[i], `${at}[${i}]`, I32_MIN, I32_MAX, "int");
    if (e) return e;
  }
  return null;
}

function checkCycleList(v, at) {
  if (v === null || typeof v !== "object" || Array.isArray(v)) {
    return `${at} should look like {"values": [5, 8, 1], "pos": 1} (pos -1 means no cycle), got ${show(v)}`;
  }
  for (const key of Object.keys(v)) {
    if (key !== "values" && key !== "pos") return `${at} has an unknown key "${key}" (only "values" and "pos")`;
  }
  const e = checkListValues(v.values, `${at}.values`);
  if (e) return e;
  if (!Number.isInteger(v.pos)) return `${at}.pos should be an int (-1 means no cycle), got ${show(v.pos)}`;
  if (v.pos < -1 || v.pos >= v.values.length) {
    return v.values.length === 0
      ? `${at}.pos must be -1 for an empty list`
      : `${at}.pos = ${v.pos} is out of range: use -1 (no cycle) or an index from 0 to ${v.values.length - 1}`;
  }
  return null;
}

function checkGraph(v, at) {
  const hint = "an adjacency list like [[2, 3], [1, 3], [1, 2]] (node i+1 is listed at index i; [] is an empty graph)";
  if (!Array.isArray(v)) return `${at} should be ${hint}, got ${show(v)}`;
  const n = v.length;
  for (let i = 0; i < n; i++) {
    if (!Array.isArray(v[i])) return `${at}[${i}] should be a list of neighbor numbers (${hint})`;
  }
  for (let i = 0; i < n; i++) {
    const seen = new Set();
    for (const j of v[i]) {
      if (!Number.isInteger(j) || j < 1 || j > n) return `${at}: node ${i + 1} lists neighbor ${show(j)}; neighbors are node numbers 1 to ${n}`;
      if (j === i + 1) return `${at}: node ${i + 1} lists itself (no self-loops)`;
      if (seen.has(j)) return `${at}: node ${i + 1} lists neighbor ${j} twice`;
      seen.add(j);
      if (!v[j - 1].includes(i + 1)) return `${at}: node ${i + 1} lists ${j}, but node ${j} does not list ${i + 1} (edges go both ways)`;
    }
  }
  if (n > 0) {
    const seen = new Set([1]);
    const queue = [1];
    for (let k = 0; k < queue.length; k++) {
      for (const j of v[queue[k] - 1]) {
        if (!seen.has(j)) {
          seen.add(j);
          queue.push(j);
        }
      }
    }
    if (seen.size < n) {
      let missing = 1;
      while (seen.has(missing)) missing++;
      return `${at}: the graph is not connected (node ${missing} can't be reached from node 1)`;
    }
  }
  return null;
}

// Checks a test value against a type. Returns an error message or null.
// `at` names the value in messages, for example "args[0]".
export function checkValue(ty, v, at) {
  switch (ty.t) {
    case "int":
      return checkInt(v, at, I32_MIN, I32_MAX, "int");
    case "long":
      return checkInt(v, at, I64_MIN, I64_MAX, "long");
    case "double":
      return typeof v === "number" || typeof v === "bigint" ? null : `${at} should be a number, got ${show(v)}`;
    case "bool":
      return typeof v === "boolean" ? null : `${at} should be true or false, got ${show(v)}`;
    case "string":
      return typeof v === "string" ? null : `${at} should be a string, got ${show(v)}`;
    case "char":
      if (typeof v !== "string" || v.length !== 1) return `${at} should be a one-character string, got ${show(v)}`;
      return v.charCodeAt(0) < 128 ? null : `${at} should be a plain ASCII character, got ${show(v)}`;
    case "array":
    case "list": {
      if (!Array.isArray(v)) return `${at} should be a list, got ${show(v)}`;
      for (let i = 0; i < v.length; i++) {
        const e = checkValue(ty.of, v[i], `${at}[${i}]`);
        if (e) return e;
      }
      return null;
    }
    case "ListNode":
      return checkListValues(v, at);
    case "TreeNode":
      return checkTree(v, at);
    case "cycle-list":
      return checkCycleList(v, at);
    case "GraphNode":
      return checkGraph(v, at);
    case "TreeNode-ref":
      return v === null ? null : checkInt(v, at, I32_MIN, I32_MAX, "int");
    case "ListNode-ref":
      return v === null || (Number.isInteger(v) && v >= 0) ? null : `${at} should be a node index (0, 1, 2, ...) or null, got ${show(v)}`;
    default:
      return `${at}: values of type ${typeName(ty)} can't be checked`;
  }
}

// Canonical form of an expected value (tree arrays lose trailing nulls).
export function normalizeValue(ty, v) {
  if (ty.t === "TreeNode" && Array.isArray(v)) return trimTree(v);
  if ((ty.t === "array" || ty.t === "list") && Array.isArray(v)) return v.map((x) => normalizeValue(ty.of, x));
  return v;
}

// ---------------------------------------------------------------- names per language

const BOXED = { int: "Integer", long: "Long", double: "Double", bool: "Boolean", char: "Character", string: "String" };

export function javaType(ty, boxed = false) {
  switch (ty.t) {
    case "int":
    case "long":
    case "double":
    case "char":
      return boxed ? BOXED[ty.t] : ty.t;
    case "bool":
      return boxed ? "Boolean" : "boolean";
    case "string":
      return "String";
    case "array":
      return `${javaType(ty.of)}[]`;
    case "list":
      return `List<${javaType(ty.of, true)}>`;
    case "ListNode":
    case "cycle-list":
    case "ListNode-ref":
      return "ListNode";
    case "TreeNode":
    case "TreeNode-ref":
      return "TreeNode";
    case "GraphNode":
      return "Node";
    case "void":
      return "void";
    default:
      throw new SpecError(`no Java type for ${typeName(ty)}`);
  }
}

// C++ type. `std` adds std:: prefixes (for generated code); the solution-facing
// form leaves them out because LeetCode adds `using namespace std;`.
export function cppType(ty, std = true) {
  const p = std ? "std::" : "";
  switch (ty.t) {
    case "int":
      return "int";
    case "long":
      return "long long";
    case "double":
      return "double";
    case "bool":
      return "bool";
    case "string":
      return `${p}string`;
    case "char":
      return "char";
    case "array":
    case "list":
      return `${p}vector<${cppType(ty.of, std)}>`;
    case "ListNode":
    case "cycle-list":
    case "ListNode-ref":
      return "ListNode*";
    case "TreeNode":
    case "TreeNode-ref":
      return "TreeNode*";
    case "GraphNode":
      return "Node*";
    case "void":
      return "void";
    default:
      throw new SpecError(`no C++ type for ${typeName(ty)}`);
  }
}

// How LeetCode passes a parameter in C++: containers by reference, the rest by value.
export function cppParamType(ty) {
  const base = cppType(ty, false);
  return ty.t === "array" || ty.t === "list" ? `${base}&` : base;
}

export function pyType(ty) {
  switch (ty.t) {
    case "int":
    case "long":
      return "int";
    case "double":
      return "float";
    case "bool":
      return "bool";
    case "string":
    case "char":
      return "str";
    case "array":
    case "list":
      return `List[${pyType(ty.of)}]`;
    case "ListNode":
    case "cycle-list":
    case "ListNode-ref":
      return "Optional[ListNode]";
    case "TreeNode":
      return "Optional[TreeNode]";
    case "TreeNode-ref":
      return "'TreeNode'";
    case "GraphNode":
      return "Optional['Node']";
    case "void":
      return "None";
    default:
      throw new SpecError(`no Python type for ${typeName(ty)}`);
  }
}

export function jsDocType(ty) {
  switch (ty.t) {
    case "int":
    case "long":
    case "double":
      return "number";
    case "bool":
      return "boolean";
    case "string":
    case "char":
      return "string";
    case "array":
    case "list":
      return `${jsDocType(ty.of)}[]`;
    case "ListNode":
    case "cycle-list":
    case "ListNode-ref":
      return "ListNode";
    case "TreeNode":
    case "TreeNode-ref":
      return "TreeNode";
    case "GraphNode":
      return "_Node";
    case "void":
      return "void";
    default:
      throw new SpecError(`no JavaScript type for ${typeName(ty)}`);
  }
}

// Mangled name used for generated helper functions in C++ and Java drivers.
export function mangle(ty) {
  if (ty.t === "array") return `${mangle(ty.of)}_A`;
  if (ty.t === "list") return `L_${mangle(ty.of)}`;
  return ty.t.replace(/[^A-Za-z0-9]/g, "_");
}
