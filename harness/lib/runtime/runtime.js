"use strict";
// Interview Sheet harness, JavaScript runtime. run.mjs copies this file into
// every generated JavaScript driver, followed by SPEC, TESTS, SOLUTION and a
// call to csMain(). The solution itself runs through vm.runInThisContext, so
// its stack traces point at solution.js and it stays sloppy-mode like LeetCode.
const csFs = require("fs");
const csVm = require("vm");
const { Worker: CsWorker, isMainThread: csIsMain } = require("worker_threads");

const CS_MARK = "@@cs@@";

// LeetCode's definitions. They become globals only when the problem's signature
// uses them. LeetCode calls the graph node _Node in JavaScript; Node is an alias.
function ListNode(val, next) {
  this.val = (val === undefined ? 0 : val);
  this.next = (next === undefined ? null : next);
}
function TreeNode(val, left, right) {
  this.val = (val === undefined ? 0 : val);
  this.left = (left === undefined ? null : left);
  this.right = (right === undefined ? null : right);
}
function _Node(val, neighbors) {
  this.val = val === undefined ? 0 : val;
  this.neighbors = neighbors === undefined ? [] : neighbors;
}

class CsBad extends Error {}

function csWrite(text) {
  const buf = Buffer.from(text, "utf8");
  let off = 0;
  while (off < buf.length) {
    try {
      off += csFs.writeSync(1, buf, off, buf.length - off);
    } catch (e) {
      if (e.code !== "EAGAIN") throw e;
    }
  }
}

function csEmit(t, status, ms, payload) {
  csWrite(`${CS_MARK}${t} ${status} ${ms.toFixed(3)} ${payload}\n`);
}

function csEmitError(t, status, msg, call) {
  const body = { msg };
  if (call !== undefined && call !== null) body.call = call;
  csEmit(t, status, 0, JSON.stringify(body));
}

function csDescribe(v) {
  let text;
  try {
    text = typeof v === "string" ? JSON.stringify(v) : String(v);
  } catch {
    text = Object.prototype.toString.call(v);
  }
  if (text.length > 60) text = text.slice(0, 60) + "...";
  const kind = v === null ? "null" : Array.isArray(v) ? "array" : typeof v;
  return `${kind} ${text}`;
}

function csFormatError(e) {
  if (!(e instanceof Error)) return `threw a non-Error value: ${csDescribe(e)}`;
  const m = /solution\.js:(\d+)/.exec(String(e.stack || ""));
  const where = m ? ` (solution.js line ${m[1]})` : "";
  return `${e.name}: ${e.message}${where}`;
}

// ---------------------------------------------------------------- building inputs

function csBuildList(values, pos) {
  const nodes = values.map((v) => new ListNode(v));
  for (let i = 0; i + 1 < nodes.length; i++) nodes[i].next = nodes[i + 1];
  if (nodes.length && pos >= 0) nodes[nodes.length - 1].next = nodes[pos];
  return { head: nodes.length ? nodes[0] : null, nodes };
}

function csBuildTree(arr) {
  if (arr.length === 0) return { root: null, nodes: [] };
  const root = new TreeNode(arr[0]);
  const nodes = [root];
  const queue = [root];
  let q = 0;
  let i = 1;
  while (q < queue.length && i < arr.length) {
    const node = queue[q++];
    if (i < arr.length && arr[i] !== null) {
      node.left = new TreeNode(arr[i]);
      nodes.push(node.left);
      queue.push(node.left);
    }
    i++;
    if (i < arr.length && arr[i] !== null) {
      node.right = new TreeNode(arr[i]);
      nodes.push(node.right);
      queue.push(node.right);
    }
    i++;
  }
  return { root, nodes };
}

function csBuildGraph(adj) {
  const nodes = adj.map((_, i) => new _Node(i + 1));
  adj.forEach((nbrs, i) => {
    nodes[i].neighbors = nbrs.map((j) => nodes[j - 1]);
  });
  return { first: nodes.length ? nodes[0] : null, nodes };
}

function csConv(ty, v, ctx, index) {
  switch (ty.t) {
    case "int":
    case "long":
    case "double":
    case "bool":
    case "string":
    case "char":
      return v;
    case "array":
    case "list":
      return v.map((x) => csConv(ty.of, x, ctx, null));
    case "ListNode": {
      const { head, nodes } = csBuildList(v, -1);
      if (index !== null) ctx.lists[index] = nodes;
      return head;
    }
    case "cycle-list": {
      const { head, nodes } = csBuildList(v.values, v.pos);
      ctx.lists[index] = nodes;
      return head;
    }
    case "TreeNode": {
      const { root, nodes } = csBuildTree(v);
      if (index !== null) ctx.trees[index] = nodes;
      return root;
    }
    case "GraphNode": {
      const { first, nodes } = csBuildGraph(v);
      ctx.graphs[index] = nodes;
      return first;
    }
    default:
      throw new Error("harness: no converter for type " + ty.t);
  }
}

// ---------------------------------------------------------------- serializing output

const CS_INT = { t: "int" };

function csSer(ty, v, ctx, path) {
  switch (ty.t) {
    case "int":
    case "long":
      if (typeof v !== "number" || !Number.isInteger(v)) throw new CsBad(`${path} should be an integer, got ${csDescribe(v)}`);
      return v;
    case "double":
      if (typeof v !== "number") throw new CsBad(`${path} should be a number, got ${csDescribe(v)}`);
      if (Number.isNaN(v)) return "NaN";
      if (!Number.isFinite(v)) return v > 0 ? "Infinity" : "-Infinity";
      return v;
    case "bool":
      if (typeof v !== "boolean") throw new CsBad(`${path} should be true or false, got ${csDescribe(v)}`);
      return v;
    case "string":
      if (typeof v !== "string") throw new CsBad(`${path} should be a string, got ${csDescribe(v)}`);
      return v;
    case "char":
      if (typeof v !== "string" || v.length !== 1) throw new CsBad(`${path} should be a one-character string, got ${csDescribe(v)}`);
      return v;
    case "array":
    case "list": {
      let arr = v;
      if (ArrayBuffer.isView(arr)) arr = Array.from(arr);
      if (!Array.isArray(arr)) throw new CsBad(`${path} should be an array, got ${csDescribe(v)}`);
      return arr.map((x, i) => csSer(ty.of, x, ctx, `${path}[${i}]`));
    }
    case "ListNode":
      return csSerList(v, path);
    case "TreeNode":
      return csSerTree(v, path);
    case "ListNode-ref": {
      if (v === null || v === undefined) return null;
      const nodes = ctx.lists[ctx.listRef] || [];
      const i = nodes.indexOf(v);
      if (i >= 0) return i;
      throw new CsBad("returned a node that is not part of the input list (return one of the list's own nodes, or null)");
    }
    case "TreeNode-ref": {
      if (v === null || v === undefined) return null;
      for (const nodes of Object.values(ctx.trees)) if (nodes.includes(v)) return v.val;
      throw new CsBad("returned a node that is not part of the input tree (return one of the tree's own nodes)");
    }
    case "GraphNode":
      return csSerGraph(v, ctx);
    default:
      throw new Error("harness: no serializer for type " + ty.t);
  }
}

function csSerList(head, path) {
  const out = [];
  const seen = new Set();
  for (let node = head; node !== null && node !== undefined; node = node.next) {
    if (typeof node !== "object" || !("val" in node)) throw new CsBad(`${path} should be a ListNode, got ${csDescribe(node)}`);
    if (seen.has(node)) throw new CsBad(`${path}: the list has a cycle (node ${out.length} links back to an earlier node)`);
    seen.add(node);
    out.push(csSer(CS_INT, node.val, null, `${path} node ${out.length} val`));
  }
  return out;
}

function csSerTree(root, path) {
  if (root === null || root === undefined) return [];
  const out = [];
  const seen = new Set();
  const queue = [root];
  for (let q = 0; q < queue.length; q++) {
    const node = queue[q];
    if (node === null || node === undefined) {
      out.push(null);
      continue;
    }
    if (typeof node !== "object" || !("val" in node)) throw new CsBad(`${path} should be a TreeNode, got ${csDescribe(node)}`);
    if (seen.has(node)) throw new CsBad(`${path}: the tree has a cycle or a node with two parents`);
    seen.add(node);
    out.push(csSer(CS_INT, node.val, null, `${path} node val`));
    queue.push(node.left === undefined ? null : node.left, node.right === undefined ? null : node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

function csSerGraph(start, ctx) {
  if (start === null || start === undefined) return [];
  const order = [start];
  const seen = new Set([start]);
  for (let k = 0; k < order.length; k++) {
    for (const nb of order[k].neighbors || []) {
      if (nb === null || nb === undefined) throw new CsBad("a neighbors list contains null");
      if (!seen.has(nb)) {
        seen.add(nb);
        order.push(nb);
      }
    }
  }
  const inputs = new Set(Object.values(ctx.graphs).flat());
  for (const node of order) {
    if (inputs.has(node)) throw new CsBad(`the returned graph reuses node ${node.val} from the input; every node must be a new copy`);
  }
  const byVal = new Map();
  for (const node of order) {
    if (!Number.isInteger(node.val) || node.val < 1 || node.val > order.length || byVal.has(node.val)) {
      throw new CsBad(`the returned graph's node values should be 1 to ${order.length} with no repeats`);
    }
    byVal.set(node.val, node);
  }
  const out = [];
  for (let v = 1; v <= order.length; v++) out.push(byVal.get(v).neighbors.map((nb) => nb.val));
  return out;
}

// ---------------------------------------------------------------- running tests

function csLookup(name) {
  return csVm.runInThisContext(`typeof ${name} === "undefined" ? undefined : ${name}`);
}

function csRunFunction(spec, tests, start, fn) {
  const params = spec.params;
  for (let t = start; t < tests.length; t++) {
    const args = tests[t];
    try {
      const ctx = { lists: {}, trees: {}, graphs: {}, listRef: spec.listRef };
      const values = new Array(params.length);
      params.forEach((p, i) => {
        if (p.type.t !== "TreeNode-ref") values[i] = csConv(p.type, args[i], ctx, i);
      });
      params.forEach((p, i) => {
        if (p.type.t === "TreeNode-ref") values[i] = args[i] === null ? null : ctx.trees[p.refIndex].find((n) => n.val === args[i]);
      });
      const began = performance.now();
      const result = fn(...values);
      const ms = performance.now() - began;
      let out;
      if (spec.inplace >= 0) {
        const k = spec.inplace;
        out = csSer(params[k].type, values[k], ctx, `${params[k].name} after the call`);
      } else {
        if (result === undefined) throw new CsBad("the function returned undefined (is a return statement missing?)");
        out = csSer(spec.returns, result, ctx, "result");
      }
      csEmit(t, "ok", ms, JSON.stringify(out));
    } catch (e) {
      if (e instanceof CsBad) csEmitError(t, "bad", e.message);
      else csEmitError(t, "err", csFormatError(e));
    }
  }
}

function csRunDesign(spec, tests, start, Cls) {
  for (let t = start; t < tests.length; t++) {
    const test = tests[t];
    let call = 0;
    try {
      const results = [];
      let obj = null;
      let ms = 0;
      for (call = 0; call < test.ops.length; call++) {
        const op = test.ops[call];
        const ctx = { lists: {}, trees: {}, graphs: {}, listRef: -1 };
        const sig = call === 0 ? spec.ctor : spec.methods[op].params;
        const values = sig.map((p, i) => csConv(p.type, test.args[call][i], ctx, null));
        if (call === 0) {
          const began = performance.now();
          obj = new Cls(...values);
          ms += performance.now() - began;
          results.push(null);
          continue;
        }
        if (typeof obj[op] !== "function") throw new TypeError(`${spec.className} has no method ${op}`);
        const began = performance.now();
        const r = obj[op](...values);
        ms += performance.now() - began;
        const ret = spec.methods[op].returns;
        if (ret.t === "void") results.push(null);
        else {
          if (r === undefined) throw new CsBad(`${op}() returned undefined (is a return statement missing?)`);
          results.push(csSer(ret, r, ctx, `${op}() result`));
        }
      }
      csEmit(t, "ok", ms, JSON.stringify(results));
    } catch (e) {
      if (e instanceof CsBad) csEmitError(t, "bad", e.message, call);
      else csEmitError(t, "err", csFormatError(e), call);
    }
  }
}

function csRun(spec, tests, source) {
  const start = Number(process.argv[2] || 0);
  for (const name of spec.predefine) {
    if (name === "ListNode") globalThis.ListNode = ListNode;
    if (name === "TreeNode") globalThis.TreeNode = TreeNode;
    if (name === "Node") {
      globalThis._Node = _Node;
      globalThis.Node = _Node;
    }
  }
  try {
    csVm.runInThisContext(source, { filename: "solution.js" });
  } catch (e) {
    csEmitError(-1, "fatal", "solution.js failed to load: " + csFormatError(e));
    return;
  }
  if (spec.kind === "function") {
    const fn = csLookup(spec.method);
    if (typeof fn !== "function") {
      csEmitError(-1, "fatal", `solution.js does not define the function ${spec.method} (write: var ${spec.method} = function (...) { ... };)`);
      return;
    }
    csRunFunction(spec, tests, start, fn);
  } else {
    const Cls = csLookup(spec.className);
    if (typeof Cls !== "function") {
      csEmitError(-1, "fatal", `solution.js does not define class ${spec.className}`);
      return;
    }
    csRunDesign(spec, tests, start, Cls);
  }
}

// The tests run in a worker thread with a 256 MB stack, so deep recursion
// (a 10,000 node chain) works like it does on LeetCode.
function csMain(spec, tests, source) {
  if (!csIsMain) {
    csRun(spec, tests, source);
    return;
  }
  const worker = new CsWorker(__filename, {
    argv: process.argv.slice(2),
    resourceLimits: { stackSizeMb: 256, maxOldGenerationSizeMb: 4096 },
  });
  worker.on("error", (e) => {
    csFs.writeSync(2, `harness: the test worker stopped: ${e && e.stack ? e.stack : e}\n`);
    process.exitCode = 70;
  });
  worker.on("exit", (code) => {
    if (code && !process.exitCode) process.exitCode = code;
  });
}
