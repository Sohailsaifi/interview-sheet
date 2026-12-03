#!/usr/bin/env node
// Runs Interview Sheet problems in Python, JavaScript, C++ and Java and checks
// every test. See tools/harness/README.md and content/sheet/SCHEMA.md.
//
//   node tools/harness/run.mjs [slug ...] [--lang py,js,cpp,java] [--json]
//        [--timeout 10] [--jobs N] [--dir <problems folder>] [--print] [--verbose]
//        [--cxx <compiler>] [--clean]
import { spawn } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import {
  closeSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, rmSync, statSync, utimesSync, writeFileSync,
} from "node:fs";
import { availableParallelism } from "node:os";
import { dirname, join, resolve } from "node:path";
import {
  CACHE_DIR, LANGS, LANG_NAMES, PROBLEMS_DIR, SOLUTION_FILES, isDir, listProblemSlugs, parseJson, parseLangList,
  relToRoot, show,
} from "./lib/common.mjs";
import { compareTest, runValidator } from "./lib/compare.mjs";
import { GENERATORS } from "./lib/drivers.mjs";
import { signatureHint } from "./lib/signatures.mjs";
import { loadProblem } from "./lib/spec.mjs";
import { detectToolchains } from "./lib/toolchain.mjs";

const HARNESS_VERSION = "1"; // bump to rebuild every cached driver
const MARK = "@@cs@@";
const COMPILE_TIMEOUT_MS = 180000;
const PRUNE_AGE_MS = 10 * 60 * 1000;
// Per process, because several people (or agents) may run the harness at once.
const TMP_DIR = join(CACHE_DIR, "tmp", String(process.pid));

const USAGE = `usage: node tools/harness/run.mjs [slug ...] [options]

Runs every test of each problem in each language (all problems when no slug is given).

options:
  --lang py,js,cpp,java   languages to run (default: all four)
  --json                  print a JSON report instead of text
  --print                 also print every test's actual output
  --verbose               show every failing test, full stderr and timings
  --timeout <seconds>     limit for one run of a driver (default 10)
  --jobs <n>              parallel jobs (default: number of CPUs)
  --dir <folder>          problems folder (default content/sheet/problems)
  --cxx <compiler>        C++ compiler to use (default /opt/homebrew/bin/g++-16, else clang++)
  --clean                 delete the build cache (tools/harness/.cache) and exit`;

function fail(msg) {
  console.error(`run.mjs: ${msg}\n\n${USAGE}`);
  process.exit(2);
}

function parseArgs(argv) {
  const opts = {
    slugs: [], langs: [...LANGS], json: false, print: false, verbose: false, timeout: 10,
    jobs: availableParallelism(), dir: PROBLEMS_DIR, cxx: null, clean: false,
  };
  for (let i = 0; i < argv.length; i++) {
    let arg = argv[i];
    let inline = null;
    if (arg.startsWith("--") && arg.includes("=")) {
      inline = arg.slice(arg.indexOf("=") + 1);
      arg = arg.slice(0, arg.indexOf("="));
    }
    const value = () => {
      if (inline !== null) return inline;
      if (i + 1 >= argv.length) fail(`${arg} needs a value`);
      return argv[++i];
    };
    switch (arg) {
      case "--lang":
      case "--langs":
        try {
          opts.langs = parseLangList(value());
        } catch (e) {
          fail(e.message);
        }
        break;
      case "--json":
        opts.json = true;
        break;
      case "--print":
        opts.print = true;
        break;
      case "--verbose":
      case "-v":
        opts.verbose = true;
        break;
      case "--timeout":
        opts.timeout = Number(value());
        if (!(opts.timeout > 0)) fail("--timeout needs a number of seconds");
        break;
      case "--jobs":
      case "-j":
        opts.jobs = Math.max(1, Math.floor(Number(value())) || 1);
        break;
      case "--dir":
        opts.dir = resolve(value());
        break;
      case "--cxx":
        opts.cxx = value();
        break;
      case "--clean":
        opts.clean = true;
        break;
      case "--help":
      case "-h":
        console.log(USAGE);
        process.exit(0);
        break;
      default:
        if (arg.startsWith("-")) fail(`unknown option ${arg}`);
        opts.slugs.push(arg.replace(/\/+$/, "").split("/").pop());
    }
  }
  if (opts.langs.length === 0) fail("--lang needs at least one language");
  return opts;
}

// ---------------------------------------------------------------- processes

const CHILD_ENV = {
  PATH: process.env.PATH || "/usr/bin:/bin",
  HOME: process.env.HOME || "/tmp",
  LANG: "en_US.UTF-8",
  PYTHONHASHSEED: "0",
  PYTHONDONTWRITEBYTECODE: "1",
  PYTHONIOENCODING: "utf-8",
};
if (process.env.TMPDIR) CHILD_ENV.TMPDIR = process.env.TMPDIR;
if (process.env.JAVA_HOME) CHILD_ENV.JAVA_HOME = process.env.JAVA_HOME;

// Runs a command with stdout and stderr going to files (so output written
// before a crash or a kill is never lost), with a time limit.
function execute(cmd, args, { cwd, timeoutMs }) {
  return new Promise((done) => {
    mkdirSync(TMP_DIR, { recursive: true });
    const base = join(TMP_DIR, `${process.pid}-${randomBytes(6).toString("hex")}`);
    const outPath = `${base}.out`;
    const errPath = `${base}.err`;
    const outFd = openSync(outPath, "w");
    const errFd = openSync(errPath, "w");
    const started = performance.now();
    let finished = false;
    let timedOut = false;
    let timer = null;
    const finish = (code, signal, error) => {
      if (finished) return;
      finished = true;
      if (timer) clearTimeout(timer);
      const read = (p) => {
        try {
          return readFileSync(p, "utf8");
        } catch {
          return "";
        }
      };
      const result = {
        code, signal, error, timedOut, ms: performance.now() - started, stdout: read(outPath), stderr: read(errPath),
      };
      rmSync(outPath, { force: true });
      rmSync(errPath, { force: true });
      done(result);
    };
    let child;
    try {
      child = spawn(cmd, args, { cwd, env: CHILD_ENV, stdio: ["ignore", outFd, errFd] });
    } catch (e) {
      closeSync(outFd);
      closeSync(errFd);
      finish(null, null, e);
      return;
    }
    closeSync(outFd);
    closeSync(errFd);
    timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);
    child.on("error", (e) => finish(null, null, e));
    child.on("exit", (code, signal) => finish(code, signal, null));
  });
}

async function pool(items, size, worker) {
  let next = 0;
  const runners = Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length) {
      const item = items[next++];
      await worker(item);
    }
  });
  await Promise.all(runners);
}

// ---------------------------------------------------------------- build cache

function toolIdentity(lang, tool) {
  if (lang === "cpp") return `${tool.cmd} ${tool.id} ${tool.flags.join(" ")}`;
  if (lang === "java") return `${tool.javac} ${tool.id}`;
  return tool.id || "";
}

function pruneSiblings(dir) {
  const parent = dirname(dir);
  let names = [];
  try {
    names = readdirSync(parent);
  } catch {
    return;
  }
  const now = Date.now();
  for (const name of names) {
    const path = join(parent, name);
    if (path === dir) continue;
    try {
      if (now - statSync(path).mtimeMs > PRUNE_AGE_MS) rmSync(path, { recursive: true, force: true });
    } catch {
      // another run may be removing it too
    }
  }
}

function writeFiles(dir, files) {
  mkdirSync(dir, { recursive: true });
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
}

// Design problems compile the solution as <ClassName>.java; report it as Solution.java.
function mapJavaNames(text, gen) {
  if (gen.solutionFile === "Solution.java") return text;
  return text.split(gen.solutionFile).join("Solution.java");
}

function compileHint(lang, text, problem) {
  const own = lang === "cpp" ? /\bsolution\.cpp:\d+/ : /\bSolution\.java:\d+/;
  const driver = lang === "cpp" ? /\bdriver\.cpp:\d+/ : /\bMain\.java:\d+/;
  if (driver.test(text) && !own.test(text)) {
    return (
      "\nThe error is in the generated driver, which usually means the solution's names or types do not match meta.json harness." +
      `\nExpected: ${signatureHint(lang, problem.spec)}`
    );
  }
  return "";
}

function trimLines(text, max) {
  const lines = text.trimEnd().split("\n");
  if (lines.length <= max) return lines.join("\n");
  return `${lines.slice(0, max).join("\n")}\n... (${lines.length - max} more lines)`;
}

async function compile(lang, tool, tmp, gen, problem) {
  let r;
  if (lang === "cpp") {
    r = await execute(tool.cmd, [...tool.flags, "-o", "main", "driver.cpp"], { cwd: tmp, timeoutMs: COMPILE_TIMEOUT_MS });
  } else {
    const args = ["-encoding", "UTF-8", "-nowarn", "-Xlint:none", "-proc:none", "-d", "classes", "Main.java", gen.solutionFile];
    r = await execute(tool.javac, args, { cwd: tmp, timeoutMs: COMPILE_TIMEOUT_MS });
  }
  if (r.error) return `could not start the compiler: ${r.error.message}`;
  if (r.timedOut) return `the compiler did not finish within ${COMPILE_TIMEOUT_MS / 1000} s`;
  if (r.code === 0) return null;
  let text = `${r.stdout}${r.stderr}`;
  if (lang === "java") text = mapJavaNames(text, gen);
  return trimLines(text, 40) + compileHint(lang, text, problem);
}

// Writes the driver into tools/harness/.cache/<lang>/<slug>/<hash>/ and compiles
// it when needed. Builds are keyed by a hash of the generated files and the
// toolchain, so an unchanged problem is never rebuilt.
async function ensureBuilt(problem, lang, gen, tool) {
  const toolId = tool.ok ? toolIdentity(lang, tool) : "none";
  const hash = createHash("sha256").update(`${HARNESS_VERSION}\0${lang}\0${toolId}\0${JSON.stringify(gen.files)}`).digest("hex").slice(0, 16);
  const dir = join(CACHE_DIR, lang, problem.slug, hash);
  const needsCompile = lang === "cpp" || lang === "java";
  const state = () => {
    let found = null;
    if (existsSync(join(dir, "compile-error.txt"))) found = { dir, error: readFileSync(join(dir, "compile-error.txt"), "utf8") };
    else if (existsSync(join(dir, ".ok")) || (!needsCompile && existsSync(join(dir, gen.entry)))) found = { dir };
    if (found) {
      try {
        utimesSync(dir, new Date(), new Date()); // mark as in use, so other runs don't prune it
      } catch {
        // pruned at this very moment; the caller reports it
      }
    }
    return found;
  };
  if (!tool.ok) {
    if (!existsSync(join(dir, gen.entry))) writeFiles(dir, gen.files);
    pruneSiblings(dir);
    return { dir, skipped: true };
  }
  const cached = state();
  if (cached) return { ...cached, cached: true };
  const tmp = `${dir}.tmp-${process.pid}-${randomBytes(4).toString("hex")}`;
  writeFiles(tmp, gen.files);
  if (needsCompile) {
    const error = await compile(lang, tool, tmp, gen, problem);
    if (error) writeFileSync(join(tmp, "compile-error.txt"), error);
    else writeFileSync(join(tmp, ".ok"), "");
  }
  try {
    renameSync(tmp, dir);
  } catch {
    rmSync(tmp, { recursive: true, force: true }); // another run built it first
  }
  pruneSiblings(dir);
  return state() || { dir, error: "harness: the build folder disappeared; run again" };
}

function runCommand(lang, tool, dir, from) {
  switch (lang) {
    case "py":
      return [tool.cmd, [...tool.args, "driver.py", String(from)]];
    case "js":
      return [tool.cmd, ["driver.cjs", String(from)]];
    case "cpp":
      return [join(dir, "main"), [String(from)]];
    default:
      return [tool.java, ["-XX:+UseSerialGC", "-cp", "classes", "Main", String(from)]];
  }
}

// ---------------------------------------------------------------- running tests

function parseOutput(text) {
  const lines = [];
  const stray = [];
  for (const raw of text.split("\n")) {
    if (raw === "") continue;
    const at = raw.indexOf(MARK);
    if (at === -1) {
      stray.push(raw);
      continue;
    }
    if (at > 0) stray.push(raw.slice(0, at));
    const m = /^(-?\d+) (ok|err|bad|fatal) (\S+) (.*)$/s.exec(raw.slice(at + MARK.length));
    if (!m) {
      stray.push(raw);
      continue;
    }
    const entry = { t: Number(m[1]), status: m[2], ms: Number(m[3]) };
    try {
      const payload = parseJson(m[4]);
      if (entry.status === "ok") entry.value = payload;
      else {
        entry.msg = payload.msg;
        entry.call = payload.call;
      }
    } catch (e) {
      entry.status = "bad";
      entry.msg = `harness: could not read the driver's output (${e.message}): ${m[4].slice(0, 200)}`;
    }
    lines.push(entry);
  }
  return { lines, stray };
}

const SIGNALS = {
  SIGSEGV: "segmentation fault: often a null pointer, a deleted node or an index out of range",
  SIGBUS: "bus error: often a bad pointer or a stack overflow",
  SIGABRT: "abort: often a failed bounds check (see stderr below)",
  SIGTRAP: "a libc++ bounds check failed, often an index out of range",
  SIGILL: "illegal instruction: often a non-void function that does not return",
  SIGFPE: "arithmetic error: often a division by zero",
  SIGKILL: "killed, possibly out of memory",
};

function lastLines(text, n) {
  const lines = text.trimEnd().split("\n").filter((l) => l.trim() !== "");
  return lines.slice(-n).join("\n");
}

async function runTests(problem, lang, tool, dir, opts) {
  const n = problem.tests.length;
  const results = new Array(n).fill(null);
  const stray = [];
  let fatal = null;
  let stderr = "";
  let from = 0;
  let wallMs = 0;
  while (from < n) {
    const [cmd, args] = runCommand(lang, tool, dir, from);
    const r = await execute(cmd, args, { cwd: dir, timeoutMs: opts.timeout * 1000 });
    wallMs += r.ms;
    if (r.error) {
      fatal = { msg: `could not start ${LANG_NAMES[lang]}: ${r.error.message}` };
      break;
    }
    try {
      writeFileSync(join(dir, "last-stdout.txt"), r.stdout);
      writeFileSync(join(dir, "last-stderr.txt"), r.stderr);
    } catch {
      // the cache folder may have been pruned by another run
    }
    const parsed = parseOutput(r.stdout);
    stray.push(...parsed.stray);
    if (r.stderr.trim()) stderr = r.stderr;
    for (const line of parsed.lines) {
      if (line.t === -1) fatal = line;
      else if (line.t >= 0 && line.t < n && !results[line.t]) results[line.t] = line;
    }
    if (fatal) break;
    let next = from;
    while (next < n && results[next]) next++;
    if (next >= n) break;
    if (r.timedOut) {
      results[next] = { status: "timeout" };
      for (let k = next + 1; k < n; k++) if (!results[k]) results[k] = { status: "skipped" };
      break;
    }
    let msg;
    if (r.signal) msg = `crashed with ${r.signal}${SIGNALS[r.signal] ? ` (${SIGNALS[r.signal]})` : ""}`;
    else if (r.code) msg = `the process exited with code ${r.code} while running this test`;
    else msg = "the process stopped before reporting this test (does the solution call exit?)";
    const tail = lastLines(r.stderr, opts.verbose ? 40 : 8);
    results[next] = { status: "crash", msg: tail ? `${msg}\nstderr:\n${tail}` : msg };
    from = next + 1;
  }
  return { results, fatal, stray, stderr, wallMs };
}

function evaluate(problem, run) {
  const failures = [];
  let passed = 0;
  let testMs = 0;
  problem.tests.forEach((test, i) => {
    const r = run.fatal ? { status: "fatal", msg: run.fatal.msg } : run.results[i] || { status: "skipped" };
    if (r.ms) testMs += r.ms;
    if (r.status === "ok") {
      const why = compareTest(problem, test, r.value);
      if (!why) {
        passed++;
        return;
      }
      failures.push({ index: i, name: test.name, kind: "wrong answer", why, actual: r.value, ms: r.ms });
      return;
    }
    const kinds = {
      err: "runtime error", bad: "invalid output", fatal: "load error", crash: "crash",
      timeout: "timeout", skipped: "not run",
    };
    const f = { index: i, name: test.name, kind: kinds[r.status] || r.status, why: r.msg || "", ms: r.ms };
    if (r.call !== undefined && r.call !== null) f.call = r.call;
    failures.push(f);
  });
  return { passed, failures, testMs };
}

async function runJob(problem, lang, tool, opts) {
  const file = SOLUTION_FILES[lang];
  if (problem.sources[lang] === null) return { status: "FAIL", error: `${file} is missing` };
  let gen;
  try {
    gen = GENERATORS[lang](problem);
  } catch (e) {
    return { status: "FAIL", error: `the harness could not generate the ${LANG_NAMES[lang]} driver: ${e.stack || e.message}` };
  }
  const build = await ensureBuilt(problem, lang, gen, tool);
  const driver = relToRoot(join(build.dir, gen.entry));
  if (build.skipped) return { status: "SKIP", reason: tool.reason, driver };
  if (build.error) return { status: "FAIL", error: `compile error\n${build.error.trimEnd()}`, driver };
  const run = await runTests(problem, lang, tool, build.dir, opts);
  const { passed, failures, testMs } = evaluate(problem, run);
  const result = {
    status: failures.length || run.stray.length ? "FAIL" : "PASS",
    passed, total: problem.tests.length, failures, driver, testMs, wallMs: run.wallMs, cachedBuild: !!build.cached,
  };
  if (run.fatal) result.error = run.fatal.msg;
  if (run.stray.length) result.stray = run.stray;
  if (opts.print) result.outputs = problem.tests.map((t, i) => run.results[i]);
  return result;
}

// ---------------------------------------------------------------- reporting

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, text) => (useColor ? `\x1b[${code}m${text}\x1b[0m` : text);
const STATUS_COLOR = { PASS: "32", FAIL: "31", SKIP: "33", ERROR: "31" };
const tag = (s) => paint(STATUS_COLOR[s] || "0", s);

function indent(text, pad) {
  return String(text).split("\n").map((l) => pad + l).join("\n");
}

function describeArgs(problem, test) {
  if (problem.spec.kind === "design") {
    return test.ops.map((op, k) => `${op}(${(test.args[k] || []).map((a) => show(a, 40)).join(", ")})`).join(", ");
  }
  return problem.spec.params.map((p, k) => `${p.name} = ${show(test.args[k], 80)}`).join(", ");
}

function formatFailure(problem, f, opts) {
  const test = problem.tests[f.index];
  const lines = [`#${f.index + 1} "${f.name}": ${f.kind}`];
  const max = opts.verbose ? 2000 : 160;
  if (f.call !== undefined) lines.push(`  in call ${f.call}, ${test.ops[f.call]}(${(test.args[f.call] || []).map((a) => show(a, 40)).join(", ")})`);
  if (f.kind !== "not run") {
    let args = describeArgs(problem, test);
    if (args.length > max) args = `${args.slice(0, max)}... (${args.length} chars)`;
    lines.push(`  args:     ${args}`);
  }
  if (f.kind === "wrong answer") {
    if (Object.hasOwn(test, "expected")) lines.push(`  expected: ${show(test.expected, max)}`);
    lines.push(`  actual:   ${show(f.actual, max)}`);
    lines.push(`  why:      ${f.why}`);
  } else if (f.kind === "timeout") {
    lines.push(`  no result within ${opts.timeout} s (an endless loop, or too slow for this input)`);
  } else if (f.why) {
    lines.push(indent(f.why, "  ").replace(/^ {2}/, "  error:    "));
  }
  return lines.join("\n");
}

function formatLangDetails(problem, lang, r, opts) {
  const out = [];
  const head = `${LANG_NAMES[lang]} (${lang})`;
  if (r.status === "FAIL" && r.error && !r.failures) {
    out.push(`${head}: ${r.error}`);
  } else if (r.error) {
    out.push(`${head}: ${r.error}`);
  } else if (r.failures && r.failures.length) {
    out.push(`${head}: ${r.failures.length} of ${r.total} tests failed`);
    const ran = r.failures.filter((f) => f.kind !== "not run");
    const notRun = r.failures.length - ran.length;
    const shown = opts.verbose ? ran : ran.slice(0, 3);
    for (const f of shown) out.push(indent(formatFailure(problem, f, opts), "  "));
    if (ran.length > shown.length) out.push(`  ... and ${ran.length - shown.length} more failing test(s) (use --verbose to see all)`);
    if (notRun) out.push(`  ${notRun} later test(s) were not run, because a test timed out`);
  }
  if (r.stray && r.stray.length) {
    out.push(`${head}: the solution printed to stdout; remove debug prints before publishing:`);
    out.push(indent(r.stray.slice(0, 5).map((l) => (l.length > 160 ? `${l.slice(0, 160)}...` : l)).join("\n"), "  | "));
    if (r.stray.length > 5) out.push(`  | ... (${r.stray.length - 5} more lines)`);
  }
  if (r.driver) out.push(`  driver: ${r.driver}`);
  return out.join("\n");
}

function langCell(r) {
  if (!r) return "";
  if (r.status === "SKIP") return "SKIP";
  if (r.status === "PASS") return `${r.passed}/${r.total}`;
  if (r.total && r.passed < r.total) return `${r.passed}/${r.total}`;
  return "FAIL"; // compile error, missing file, or every test passed but the solution printed
}

function printProblem(problem, opts, width) {
  const name = problem.slug.padEnd(width);
  if (problem.errors.length) {
    console.log(`${tag("ERROR")} ${name} the problem files have ${problem.errors.length} problem(s):`);
    for (const e of problem.errors) console.log(indent(e, "        - ").replace(/\n {8}- /g, "\n          "));
    return;
  }
  const statuses = opts.langs.map((l) => problem.results[l].status);
  const overall = statuses.includes("FAIL") ? "FAIL" : statuses.every((s) => s === "SKIP") ? "SKIP" : "PASS";
  const cells = opts.langs.map((l) => {
    const r = problem.results[l];
    const cell = `${l} ${langCell(r)}`.padEnd(10);
    return r.status === "FAIL" ? paint("31", cell) : r.status === "SKIP" ? paint("33", cell) : cell;
  });
  console.log(`${tag(overall).padEnd(useColor ? 13 : 4)}  ${name} ${cells.join(" ")}`.trimEnd());
  for (const l of opts.langs) {
    const r = problem.results[l];
    if (r.status === "FAIL") console.log(indent(formatLangDetails(problem, l, r, opts), "      "));
    if (opts.verbose && r.status === "PASS") console.log(`      ${l}: ${r.passed} tests, ${r.testMs.toFixed(1)} ms in tests, ${r.wallMs.toFixed(0)} ms wall${r.cachedBuild ? ", cached build" : ""}`);
    if (opts.print && r.outputs) {
      problem.tests.forEach((t, i) => {
        const o = r.outputs[i];
        const text = !o ? "(no result)" : o.status === "ok" ? show(o.value, 200) : `${o.status}: ${o.msg || ""}`;
        console.log(`      ${l} #${i + 1} "${t.name}" ${o && o.ms !== undefined ? `${o.ms.toFixed(2)} ms ` : ""}${text}`);
      });
    }
  }
}

// Big values (large tests) become a truncated string, so reports stay small.
// The full data is always in tests.json, at the failure's index.
function compact(v) {
  if (v === undefined) return undefined;
  const text = show(v, 100000);
  return text.length <= 2000 ? v : `${text.slice(0, 2000)}... (truncated)`;
}

function jsonReport(problems, opts, tc, totals) {
  return {
    ok: totals.fail === 0 && totals.error === 0,
    languages: Object.fromEntries(opts.langs.map((l) => [l, tc[l].ok ? { ok: true, tool: tc[l].id } : { ok: false, reason: tc[l].reason }])),
    summary: totals,
    problems: problems.map((p) => ({
      slug: p.slug,
      errors: p.errors,
      results: Object.fromEntries(Object.entries(p.results).map(([lang, r]) => [lang, {
        status: r.status,
        passed: r.passed,
        total: r.total,
        reason: r.reason,
        error: r.error,
        stray: r.stray,
        driver: r.driver,
        testMs: r.testMs,
        failures: (r.failures || []).map((f) => ({
          test: f.name, index: f.index, kind: f.kind, why: f.why, call: f.call,
          args: compact(p.tests[f.index].args), ops: compact(p.tests[f.index].ops),
          expected: compact(p.tests[f.index].expected), actual: compact(f.actual),
        })),
        outputs: r.outputs,
      }])),
    })),
  };
}

// ---------------------------------------------------------------- main

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.clean) {
    rmSync(CACHE_DIR, { recursive: true, force: true });
    console.log(`removed ${relToRoot(CACHE_DIR)}`);
    return 0;
  }
  if (!isDir(opts.dir)) fail(`problems folder not found: ${opts.dir}`);
  const available = listProblemSlugs(opts.dir);
  const slugs = opts.slugs.length ? [...new Set(opts.slugs)] : available;
  const unknown = slugs.filter((s) => !available.includes(s));
  if (unknown.length) fail(`no problem folder for ${unknown.map((s) => `"${s}"`).join(", ")} in ${relToRoot(opts.dir)}`);
  if (slugs.length === 0) {
    console.log(`no problems in ${relToRoot(opts.dir)} yet (create one with node tools/harness/new.mjs <slug>)`);
    return 0;
  }

  const tc = detectToolchains({ langs: opts.langs, cxx: opts.cxx });
  const problems = slugs.map((slug) => loadProblem(join(opts.dir, slug), slug));
  for (const p of problems) {
    p.results = {};
    if (p.errors.length || p.spec.compare !== "validator") continue;
    for (const t of p.tests) {
      if (!Object.hasOwn(t, "expected")) continue;
      const why = runValidator(p.validator, t, t.expected);
      if (why) p.errors.push(`tests.json test "${t.name}": validate.js rejects this test's own "expected" value: ${why}`);
    }
  }

  const width = Math.max(...slugs.map((s) => s.length));
  if (!opts.json) {
    const tools = opts.langs.map((l) => `${l}: ${tc[l].ok ? tc[l].id : "not available"}`).join("; ");
    console.log(`Interview Sheet harness: ${slugs.length} problem(s), ${tools}`);
  }

  const jobs = [];
  for (const p of problems) if (!p.errors.length) for (const lang of opts.langs) jobs.push({ p, lang });
  let printed = 0;
  const flush = () => {
    while (printed < problems.length) {
      const p = problems[printed];
      if (!p.errors.length && opts.langs.some((l) => !p.results[l])) break;
      if (!opts.json) printProblem(p, opts, width);
      printed++;
    }
  };
  flush();
  await pool(jobs, opts.jobs, async ({ p, lang }) => {
    try {
      p.results[lang] = await runJob(p, lang, tc[lang], opts);
    } catch (e) {
      p.results[lang] = { status: "FAIL", error: `harness error: ${e.stack || e.message}` };
    }
    flush();
  });
  flush();

  const totals = { problems: problems.length, pass: 0, fail: 0, skip: 0, error: 0 };
  for (const p of problems) {
    if (p.errors.length) {
      totals.error++;
      continue;
    }
    for (const l of opts.langs) totals[p.results[l].status.toLowerCase()]++;
  }
  try {
    rmSync(TMP_DIR, { recursive: true, force: true });
  } catch {
    // another run may still use it
  }
  if (opts.json) {
    console.log(JSON.stringify(jsonReport(problems, opts, tc, totals), (k, v) => (typeof v === "bigint" ? Number(v) : v), 2));
  } else {
    const parts = [`${totals.pass} passed`, `${totals.fail} failed`, `${totals.skip} skipped`];
    if (totals.error) parts.push(`${totals.error} problem(s) with broken files`);
    console.log(`\n${problems.length} problem(s) x ${opts.langs.length} language(s): ${parts.join(", ")}`);
    for (const l of opts.langs) {
      if (!tc[l].ok) console.log(`${LANG_NAMES[l]} skipped: ${tc[l].reason}. Its drivers are still written to ${relToRoot(join(CACHE_DIR, l))}/.`);
    }
  }
  return totals.fail || totals.error ? 1 : 0;
}

// Set exitCode instead of calling process.exit(), so a long report written to
// a pipe is never cut short.
main().then(
  (code) => {
    process.exitCode = code;
  },
  (e) => {
    console.error(`run.mjs: harness error: ${e.stack || e.message}`);
    process.exitCode = 2;
  },
);
