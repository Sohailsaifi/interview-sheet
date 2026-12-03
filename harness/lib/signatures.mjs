// The method signatures a solution must have in each language, derived from
// meta.json "harness". Used for hints in run.mjs and for stubs in new.mjs.
import { cppParamType, cppType, javaType, jsDocType, pyType } from "./types.mjs";

const list = (params, fn) => params.map(fn).join(", ");

export function functionSignature(lang, spec) {
  const { method, params, returns } = spec;
  switch (lang) {
    case "py":
      return `def ${method}(self${params.map((p) => `, ${p.name}: ${pyType(p.type)}`).join("")}) -> ${pyType(returns)}:`;
    case "java":
      return `public ${javaType(returns)} ${method}(${list(params, (p) => `${javaType(p.type)} ${p.name}`)})`;
    case "cpp":
      return `${cppType(returns, false)} ${method}(${list(params, (p) => `${cppParamType(p.type)} ${p.name}`)})`;
    case "js":
      return `var ${method} = function (${list(params, (p) => p.name)})`;
    default:
      return "";
  }
}

function methodLine(lang, cls, m) {
  switch (lang) {
    case "py":
      return `def ${m.name}(self${m.params.map((p) => `, ${p.name}: ${pyType(p.type)}`).join("")}) -> ${pyType(m.returns)}:`;
    case "java":
      return `public ${javaType(m.returns)} ${m.name}(${list(m.params, (p) => `${javaType(p.type)} ${p.name}`)})`;
    case "cpp":
      return `${cppType(m.returns, false)} ${m.name}(${list(m.params, (p) => `${cppParamType(p.type)} ${p.name}`)})`;
    case "js":
      return `${m.name}(${list(m.params, (p) => p.name)})`;
    default:
      return "";
  }
}

function ctorLine(lang, spec) {
  const { className, ctor } = spec;
  switch (lang) {
    case "py":
      return `def __init__(self${ctor.map((p) => `, ${p.name}: ${pyType(p.type)}`).join("")}):`;
    case "java":
      return `public ${className}(${list(ctor, (p) => `${javaType(p.type)} ${p.name}`)})`;
    case "cpp":
      return `${className}(${list(ctor, (p) => `${cppParamType(p.type)} ${p.name}`)})`;
    case "js":
      return `constructor(${list(ctor, (p) => p.name)})`;
    default:
      return "";
  }
}

// One-line summary, for error hints.
export function signatureHint(lang, spec) {
  if (spec.kind === "function") return functionSignature(lang, spec);
  const parts = [ctorLine(lang, spec), ...Object.values(spec.methods).map((m) => methodLine(lang, spec.className, m))];
  return `class ${spec.className} with ${parts.join("; ")}`;
}

const STUB_BODY = {
  py: "        pass  # TODO",
  java: "        // TODO",
  cpp: "        // TODO",
  js: "  // TODO",
};

// A solution file skeleton with the right signature, LeetCode style.
export function solutionStub(lang, spec) {
  if (spec.kind === "function") {
    const sig = functionSignature(lang, spec);
    switch (lang) {
      case "py":
        return `class Solution:\n    ${sig}\n${STUB_BODY.py}\n`;
      case "java":
        return `class Solution {\n    ${sig} {\n${STUB_BODY.java}\n    }\n}\n`;
      case "cpp":
        return `class Solution {\npublic:\n    ${sig} {\n${STUB_BODY.cpp}\n    }\n};\n`;
      case "js": {
        const doc = ["/**", ...spec.params.map((p) => ` * @param {${jsDocType(p.type)}} ${p.name}`), ` * @return {${jsDocType(spec.returns)}}`, " */"];
        return `${doc.join("\n")}\n${sig} {\n${STUB_BODY.js}\n};\n`;
      }
      default:
        return "";
    }
  }
  const methods = Object.values(spec.methods);
  switch (lang) {
    case "py":
      return [`class ${spec.className}:`, "", `    ${ctorLine(lang, spec)}`, STUB_BODY.py, ...methods.flatMap((m) => ["", `    ${methodLine(lang, spec.className, m)}`, STUB_BODY.py]), ""].join("\n");
    case "java":
      return [`class ${spec.className} {`, `    ${ctorLine(lang, spec)} {`, STUB_BODY.java, "    }", ...methods.flatMap((m) => ["", `    ${methodLine(lang, spec.className, m)} {`, STUB_BODY.java, "    }"]), "}", ""].join("\n");
    case "cpp":
      return [`class ${spec.className} {`, "public:", `    ${ctorLine(lang, spec)} {`, STUB_BODY.cpp, "    }", ...methods.flatMap((m) => ["", `    ${methodLine(lang, spec.className, m)} {`, STUB_BODY.cpp, "    }"]), "};", ""].join("\n");
    case "js":
      return [`class ${spec.className} {`, `  ${ctorLine(lang, spec)} {`, "    // TODO", "  }", ...methods.flatMap((m) => ["", `  ${methodLine(lang, spec.className, m)} {`, "    // TODO", "  }"]), "}", ""].join("\n");
    default:
      return "";
  }
}
