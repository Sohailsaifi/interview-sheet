// Compares a solution's output with a test's expected value, using the compare
// modes in content/sheet/SCHEMA.md. Returns null when they match, otherwise a
// short reason.
import { show, toJson } from "./common.mjs";
import { hasDouble } from "./types.mjs";

export const TOLERANCE = 1e-5;

function numbersEqual(a, b, tol) {
  if (typeof a === "bigint" || typeof b === "bigint") {
    if (tol > 0) return Math.abs(Number(a) - Number(b)) <= tol;
    return typeof a === typeof b && a === b;
  }
  if (tol > 0) return Math.abs(a - b) <= tol;
  return a === b;
}

function isNum(v) {
  return typeof v === "number" || typeof v === "bigint";
}

// First difference between two JSON values, as a message, or null.
export function firstDiff(expected, actual, tol, path = "") {
  const where = path || "result";
  if (Array.isArray(expected) || Array.isArray(actual)) {
    if (!Array.isArray(expected) || !Array.isArray(actual)) return `${where}: expected ${show(expected, 80)}, got ${show(actual, 80)}`;
    const n = Math.min(expected.length, actual.length);
    for (let i = 0; i < n; i++) {
      const d = firstDiff(expected[i], actual[i], tol, `${path}[${i}]`);
      if (d) {
        return expected.length === actual.length ? d : `${where} has ${actual.length} items, expected ${expected.length}; first difference ${d}`;
      }
    }
    if (expected.length !== actual.length) {
      return actual.length > expected.length
        ? `${where} has ${actual.length} items, expected ${expected.length} (extra from index ${n}: ${show(actual.slice(n), 80)})`
        : `${where} has ${actual.length} items, expected ${expected.length} (missing from index ${n}: ${show(expected.slice(n), 80)})`;
    }
    return null;
  }
  if (isNum(expected) && isNum(actual)) {
    return numbersEqual(expected, actual, tol) ? null : `${where}: expected ${show(expected)}, got ${show(actual)}`;
  }
  return expected === actual ? null : `${where}: expected ${show(expected, 80)}, got ${show(actual, 80)}`;
}

const RANK = (v) => (v === null ? 0 : typeof v === "boolean" ? 1 : isNum(v) ? 2 : typeof v === "string" ? 3 : Array.isArray(v) ? 4 : 5);

// A total order on JSON values: null < booleans < numbers < strings < arrays.
export function compareJson(a, b) {
  const ra = RANK(a);
  const rb = RANK(b);
  if (ra !== rb) return ra - rb;
  if (ra === 1) return Number(a) - Number(b);
  if (ra === 2) {
    if (typeof a === "bigint" || typeof b === "bigint") {
      const x = BigInt(a);
      const y = BigInt(b);
      return x < y ? -1 : x > y ? 1 : 0;
    }
    return a < b ? -1 : a > b ? 1 : 0;
  }
  if (ra === 3) return a < b ? -1 : a > b ? 1 : 0;
  if (ra === 4) {
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) {
      const c = compareJson(a[i], b[i]);
      if (c) return c;
    }
    return a.length - b.length;
  }
  return 0;
}

function unorderedDiff(expected, actual, deep, tol) {
  if (!Array.isArray(actual)) return `expected a list, got ${show(actual, 80)}`;
  const prep = (x) => (deep && Array.isArray(x) ? [...x].sort(compareJson) : x);
  const e = expected.map(prep).sort(compareJson);
  const a = actual.map(prep).sort(compareJson);
  if (!firstDiff(e, a, tol)) return null;
  const counts = new Map();
  for (const x of e) {
    const k = toJson(x);
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  const extra = [];
  for (const x of a) {
    const k = toJson(x);
    if (counts.get(k) > 0) counts.set(k, counts.get(k) - 1);
    else extra.push(k);
  }
  const missing = [];
  for (const [k, c] of counts) for (let i = 0; i < c; i++) missing.push(k);
  const list = (xs) => (xs.length === 0 ? "nothing" : show(JSON.parse(`[${xs.slice(0, 8).join(",")}]`), 120) + (xs.length > 8 ? ` and ${xs.length - 8} more` : ""));
  const order = deep ? "in any order (inner lists sorted)" : "in any order";
  return `compared ${order}: ${actual.length} items, expected ${expected.length}; missing ${list(missing)}; unexpected ${list(extra)}`;
}

// Plain JSON copy (BigInt becomes Number) so validators see ordinary values.
function plain(v) {
  return v === undefined ? undefined : JSON.parse(toJson(v));
}

export function runValidator(validator, test, output) {
  let verdict;
  try {
    verdict = validator(plain(test.args), plain(output), plain(test));
  } catch (e) {
    return `validate.js threw ${e && e.name ? e.name : "an error"}: ${e && e.message ? e.message : String(e)}`;
  }
  if (verdict === true) return null;
  if (typeof verdict === "string" && verdict.trim() !== "") return verdict;
  return `validate.js returned ${show(verdict)}; it must return true or a reason string`;
}

function callLabel(test, k) {
  const args = test.args[k] || [];
  return `call ${k}, ${test.ops[k]}(${args.map((a) => show(a, 40)).join(", ")})`;
}

// Compares one test. `actual` is the parsed output of the driver.
export function compareTest(problem, test, actual) {
  const { spec, validator } = problem;
  if (spec.compare === "validator") return runValidator(validator, test, actual);

  if (spec.kind === "design") {
    if (!Array.isArray(actual) || actual.length !== test.ops.length) return `expected ${test.ops.length} results, got ${show(actual, 80)}`;
    for (let k = 0; k < test.ops.length; k++) {
      const m = k === 0 ? null : spec.methods[test.ops[k]];
      const tol = spec.compare === "float" || (m && hasDouble(m.returns)) ? TOLERANCE : 0;
      const d = firstDiff(test.expected[k], actual[k], tol, "");
      if (d) return `${callLabel(test, k)}: expected ${show(test.expected[k], 80)}, got ${show(actual[k], 80)}`;
    }
    return null;
  }

  const outType = spec.inplace >= 0 ? spec.params[spec.inplace].type : spec.returns;
  const tol = spec.compare === "float" || hasDouble(outType) ? TOLERANCE : 0;
  if (spec.compare === "unordered") return unorderedDiff(test.expected, actual, false, tol);
  if (spec.compare === "unordered-deep") return unorderedDiff(test.expected, actual, true, tol);
  return firstDiff(test.expected, actual, tol);
}
