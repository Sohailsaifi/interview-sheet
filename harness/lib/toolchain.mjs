// Finds the compilers and interpreters the harness uses. Each entry is either
// { ok: true, ... } or { ok: false, reason }.
import { accessSync, constants, readdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { SHIM_DIR } from "./common.mjs";

function isExecutable(path) {
  try {
    accessSync(path, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function pathDirs() {
  return (process.env.PATH || "").split(":").filter(Boolean);
}

export function which(name) {
  for (const dir of pathDirs()) {
    const full = join(dir, name);
    if (isExecutable(full)) return full;
  }
  return null;
}

function versionOf(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: "utf8", timeout: 20000 });
  if (r.error || r.status !== 0) return null;
  return `${r.stdout || ""}${r.stderr || ""}`.trim().split("\n")[0];
}

function detectPython() {
  const cmd = which("python3");
  const id = cmd && versionOf(cmd, ["--version"]);
  if (!id) return { ok: false, reason: "python3 was not found on PATH" };
  return { ok: true, cmd, args: ["-P", "-s"], id };
}

const CXX_NOTE =
  "looked for /opt/homebrew/bin/g++-16, g++-NN on PATH and clang++ (set CS_CXX or pass --cxx to choose one)";

function gccOnPath() {
  const found = [];
  for (const dir of pathDirs()) {
    let names = [];
    try {
      names = readdirSync(dir);
    } catch {
      continue;
    }
    for (const name of names) {
      const m = /^g\+\+-(\d+)$/.exec(name);
      if (m) found.push({ path: join(dir, name), version: Number(m[1]) });
    }
  }
  return found.sort((a, b) => b.version - a.version).map((f) => f.path);
}

function detectCxx(forced) {
  const candidates = forced ? [forced] : ["/opt/homebrew/bin/g++-16", ...gccOnPath(), "clang++"];
  for (const c of candidates) {
    const cmd = c.includes("/") ? c : which(c);
    if (!cmd || !isExecutable(cmd)) continue;
    const r = spawnSync(cmd, ["--version"], { encoding: "utf8", timeout: 20000 });
    if (r.error || r.status !== 0) continue;
    const id = (r.stdout || "").trim().split("\n")[0];
    const clang = /clang/i.test(r.stdout || "");
    // -Werror=return-type: a function that can end without returning is a
    // compile error on LeetCode too.
    const flags = ["-std=c++17", "-O1", "-Werror=return-type"];
    if (clang) {
      // Apple's libc++ has no bits/stdc++.h, so a shim header provides it.
      flags.push("-isystem", SHIM_DIR, "-D_LIBCPP_HARDENING_MODE=_LIBCPP_HARDENING_MODE_EXTENSIVE", "-fno-color-diagnostics", "-ferror-limit=12");
    } else {
      // Bounds checks for vector and string operator[], like LeetCode's sanitizers.
      flags.push("-D_GLIBCXX_ASSERTIONS", "-fdiagnostics-color=never", "-fmax-errors=12");
    }
    if (process.platform === "darwin") flags.push("-Wl,-stack_size,0x10000000"); // 256 MB main stack
    return { ok: true, cmd, kind: clang ? "clang" : "gcc", flags, id };
  }
  return { ok: false, reason: forced ? `the C++ compiler ${forced} does not run` : `no C++ compiler found (${CXX_NOTE})` };
}

const JDK_NOTE =
  "looked for javac in $JAVA_HOME/bin, /opt/homebrew/opt/openjdk*/bin, /usr/local/opt/openjdk*/bin, " +
  "/Library/Java/JavaVirtualMachines/*/Contents/Home/bin and on PATH";

function detectJava() {
  const dirs = [];
  if (process.env.JAVA_HOME) dirs.push(join(process.env.JAVA_HOME, "bin"));
  dirs.push("/opt/homebrew/opt/openjdk@21/bin", "/opt/homebrew/opt/openjdk/bin");
  for (const base of ["/opt/homebrew/opt", "/usr/local/opt"]) {
    try {
      for (const name of readdirSync(base).sort().reverse()) {
        if (/^openjdk(@\d+)?$/.test(name)) dirs.push(join(base, name, "bin"));
      }
    } catch {
      // not there
    }
  }
  try {
    for (const name of readdirSync("/Library/Java/JavaVirtualMachines").sort().reverse()) {
      dirs.push(join("/Library/Java/JavaVirtualMachines", name, "Contents", "Home", "bin"));
    }
  } catch {
    // not there
  }
  dirs.push(...pathDirs());
  const tried = new Set();
  for (const dir of dirs) {
    if (tried.has(dir)) continue;
    tried.add(dir);
    const javac = join(dir, "javac");
    const java = join(dir, "java");
    if (!isExecutable(javac) || !isExecutable(java)) continue;
    // macOS ships /usr/bin/javac as a stub that fails without a JDK, so run it.
    const id = versionOf(javac, ["-version"]);
    if (id) return { ok: true, javac, java, id };
  }
  return { ok: false, reason: `no JDK found (${JDK_NOTE}); install one, for example: brew install openjdk@21` };
}

export function detectToolchains({ langs, cxx }) {
  const tc = {};
  if (langs.includes("py")) tc.py = detectPython();
  if (langs.includes("js")) tc.js = { ok: true, cmd: process.execPath, args: [], id: `node ${process.version}` };
  if (langs.includes("cpp")) tc.cpp = detectCxx(cxx || process.env.CS_CXX || null);
  if (langs.includes("java")) tc.java = detectJava();
  return tc;
}
