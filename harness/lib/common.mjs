// Shared helpers for the Interview Sheet tools (run.mjs, lint.mjs, new.mjs).
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const HARNESS_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const ROOT = resolve(HARNESS_DIR, "..", "..");
export const SHEET_DIR = join(ROOT, "content", "sheet");
export const PROBLEMS_DIR = join(SHEET_DIR, "problems");
export const PATTERNS_FILE = join(SHEET_DIR, "patterns.json");
export const CACHE_DIR = join(HARNESS_DIR, ".cache");
export const RUNTIME_DIR = join(HARNESS_DIR, "lib", "runtime");
export const SHIM_DIR = join(HARNESS_DIR, "lib", "shim");

export const LANGS = ["py", "js", "cpp", "java"];
export const SOLUTION_FILES = { py: "solution.py", js: "solution.js", cpp: "solution.cpp", java: "Solution.java" };
export const LANG_NAMES = { py: "Python", js: "JavaScript", cpp: "C++", java: "Java" };

const LANG_ALIASES = {
  py: "py", python: "py", python3: "py",
  js: "js", javascript: "js", node: "js",
  cpp: "cpp", "c++": "cpp", cxx: "cpp",
  java: "java",
};

export function parseLangList(text) {
  const out = [];
  for (const raw of text.split(",")) {
    const name = raw.trim().toLowerCase();
    if (!name) continue;
    const lang = LANG_ALIASES[name];
    if (!lang) throw new Error(`unknown language "${raw}" (use py, js, cpp, java)`);
    if (!out.includes(lang)) out.push(lang);
  }
  return out;
}

// JSON.parse that keeps integers outside the safe range exact (as BigInt).
export function parseJson(text) {
  return JSON.parse(text, (key, value, ctx) => {
    if (typeof value === "number" && !Number.isSafeInteger(value) && ctx && /^-?\d+$/.test(ctx.source)) {
      return BigInt(ctx.source);
    }
    return value;
  });
}

// JSON.stringify that writes BigInt values as plain integers.
export function toJson(value, space) {
  return JSON.stringify(value, (key, v) => (typeof v === "bigint" ? JSON.rawJSON(v.toString()) : v), space);
}

// Same as toJson, with every non-ASCII character escaped, so the text can be
// embedded in any source file safely.
export function toAsciiJson(value) {
  return toJson(value).replace(/[^\x00-\x7e]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
}

// Short one-line rendering of a value for messages.
export function show(value, max = 200) {
  let text;
  if (value === undefined) text = "undefined";
  else {
    try {
      text = toJson(value);
    } catch {
      text = String(value);
    }
  }
  if (text.length > max) text = `${text.slice(0, max)}... (${text.length} chars)`;
  return text;
}

export function readText(file) {
  return readFileSync(file, "utf8");
}

export function isDir(path) {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
}

// patterns.json: returns { list, bySlug: Map(problemSlug -> pattern), order: Map(problemSlug -> index) }
export function loadPatterns(file = PATTERNS_FILE) {
  const list = JSON.parse(readFileSync(file, "utf8"));
  const bySlug = new Map();
  const order = new Map();
  for (const pattern of list) {
    for (const slug of pattern.problems || []) {
      if (!bySlug.has(slug)) {
        bySlug.set(slug, pattern);
        order.set(slug, order.size);
      }
    }
  }
  return { list, bySlug, order };
}

// Problem folders under `dir`, in site order (patterns.json), then alphabetical.
export function listProblemSlugs(dir) {
  if (!existsSync(dir)) return [];
  const slugs = readdirSync(dir).filter((name) => !name.startsWith(".") && isDir(join(dir, name)));
  let order = new Map();
  try {
    order = loadPatterns().order;
  } catch {
    // patterns.json missing or broken: fall back to alphabetical
  }
  const rank = (s) => (order.has(s) ? order.get(s) : Number.MAX_SAFE_INTEGER);
  return slugs.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

export function relToRoot(path) {
  return path.startsWith(ROOT + "/") ? path.slice(ROOT.length + 1) : path;
}
