# Interview Sheet harness, Python runtime. run.mjs copies this file into every
# generated Python driver, followed by SPEC, TESTS, SOLUTION and a call to _main().
import json
import math
import sys
import time
import traceback
from collections import deque as _deque
from typing import List, Optional

# Deep recursion (a 10,000 node chain) should not fail because of the default limit of 1000.
sys.setrecursionlimit(100000)

_MARK = "@@cs@@"
_OUT = sys.stdout


# LeetCode's definitions. They are put in the solution's namespace only when the
# problem's signature uses them, as on LeetCode.
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


_PREDEFINED = {"ListNode": ListNode, "TreeNode": TreeNode, "Node": Node}


class _Bad(Exception):
    """The solution returned something that does not match the declared type."""


def _emit(t, status, ms, payload):
    _OUT.write(f"{_MARK}{t} {status} {ms:.3f} {payload}\n")
    _OUT.flush()


def _emit_error(t, status, msg, call=None):
    body = {"msg": msg}
    if call is not None:
        body["call"] = call
    _emit(t, status, 0.0, json.dumps(body))


def _describe(v):
    text = repr(v)
    if len(text) > 60:
        text = text[:60] + "..."
    return f"{type(v).__name__} {text}"


def _format_exc(e):
    frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == "solution.py"]
    where = ""
    if isinstance(e, SyntaxError) and e.filename == "solution.py":
        where = f" (solution.py line {e.lineno})"
        return f"SyntaxError: {e.msg}{where}"
    if frames:
        f = frames[-1]
        where = f" (solution.py line {f.lineno}, in {f.name})"
    msg = str(e)
    return f"{type(e).__name__}: {msg}{where}" if msg else f"{type(e).__name__}{where}"


# ------------------------------------------------------------- building inputs

def _build_list(values, pos=-1):
    nodes = [ListNode(v) for v in values]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    if nodes and pos >= 0:
        nodes[-1].next = nodes[pos]
    return (nodes[0] if nodes else None), nodes


def _build_tree(arr):
    if not arr:
        return None, []
    root = TreeNode(arr[0])
    nodes = [root]
    queue = _deque([root])
    i = 1
    while queue and i < len(arr):
        node = queue.popleft()
        if i < len(arr) and arr[i] is not None:
            node.left = TreeNode(arr[i])
            nodes.append(node.left)
            queue.append(node.left)
        i += 1
        if i < len(arr) and arr[i] is not None:
            node.right = TreeNode(arr[i])
            nodes.append(node.right)
            queue.append(node.right)
        i += 1
    return root, nodes


def _build_graph(adj):
    nodes = [Node(i + 1) for i in range(len(adj))]
    for node, nbrs in zip(nodes, adj):
        node.neighbors = [nodes[j - 1] for j in nbrs]
    return (nodes[0] if nodes else None), nodes


def _conv(ty, v, ctx, index):
    t = ty["t"]
    if t == "double":
        return float(v)
    if t in ("int", "long", "bool", "string", "char"):
        return v
    if t in ("array", "list"):
        return [_conv(ty["of"], x, ctx, None) for x in v]
    if t == "ListNode":
        head, nodes = _build_list(v)
        if index is not None:
            ctx["lists"][index] = nodes
        return head
    if t == "cycle-list":
        head, nodes = _build_list(v["values"], v["pos"])
        ctx["lists"][index] = nodes
        return head
    if t == "TreeNode":
        root, nodes = _build_tree(v)
        if index is not None:
            ctx["trees"][index] = nodes
        return root
    if t == "GraphNode":
        first, nodes = _build_graph(v)
        ctx["graphs"][index] = nodes
        return first
    raise RuntimeError("harness: no converter for type " + t)


# ------------------------------------------------------------- serializing output

def _ser(ty, v, ctx, path="result"):
    t = ty["t"]
    if t in ("int", "long"):
        if type(v) is not int:
            raise _Bad(f"{path} should be an int, got {_describe(v)}")
        return v
    if t == "double":
        if type(v) not in (int, float):
            raise _Bad(f"{path} should be a float, got {_describe(v)}")
        v = float(v)
        if math.isnan(v):
            return "NaN"
        if math.isinf(v):
            return "Infinity" if v > 0 else "-Infinity"
        return v
    if t == "bool":
        if type(v) is not bool:
            raise _Bad(f"{path} should be True or False, got {_describe(v)}")
        return v
    if t == "string":
        if type(v) is not str:
            raise _Bad(f"{path} should be a str, got {_describe(v)}")
        return v
    if t == "char":
        if type(v) is not str or len(v) != 1:
            raise _Bad(f"{path} should be a one-character str, got {_describe(v)}")
        return v
    if t in ("array", "list"):
        if not isinstance(v, (list, tuple)):
            raise _Bad(f"{path} should be a list, got {_describe(v)}")
        return [_ser(ty["of"], x, ctx, f"{path}[{i}]") for i, x in enumerate(v)]
    if t == "ListNode":
        return _ser_list(v, path)
    if t == "TreeNode":
        return _ser_tree(v, path)
    if t == "ListNode-ref":
        if v is None:
            return None
        for i, node in enumerate(ctx["lists"].get(ctx["listRef"], [])):
            if node is v:
                return i
        raise _Bad("returned a node that is not part of the input list (return one of the list's own nodes, or None)")
    if t == "TreeNode-ref":
        if v is None:
            return None
        for nodes in ctx["trees"].values():
            for node in nodes:
                if node is v:
                    return node.val
        raise _Bad("returned a node that is not part of the input tree (return one of the tree's own nodes)")
    if t == "GraphNode":
        return _ser_graph(v, ctx)
    raise RuntimeError("harness: no serializer for type " + t)


_INT = {"t": "int"}


def _ser_list(head, path):
    out = []
    seen = set()
    node = head
    while node is not None:
        if not hasattr(node, "val") or not hasattr(node, "next"):
            raise _Bad(f"{path} should be a ListNode, got {_describe(node)}")
        if id(node) in seen:
            raise _Bad(f"{path}: the list has a cycle (node {len(out)} links back to an earlier node)")
        seen.add(id(node))
        out.append(_ser(_INT, node.val, None, f"{path} node {len(out)} val"))
        node = node.next
    return out


def _ser_tree(root, path):
    if root is None:
        return []
    out = []
    seen = set()
    queue = _deque([root])
    while queue:
        node = queue.popleft()
        if node is None:
            out.append(None)
            continue
        if not hasattr(node, "left") or not hasattr(node, "right"):
            raise _Bad(f"{path} should be a TreeNode, got {_describe(node)}")
        if id(node) in seen:
            raise _Bad(f"{path}: the tree has a cycle or a node with two parents")
        seen.add(id(node))
        out.append(_ser(_INT, node.val, None, f"{path} node val"))
        queue.append(node.left)
        queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out


def _ser_graph(start, ctx):
    if start is None:
        return []
    order = [start]
    seen = {id(start)}
    k = 0
    while k < len(order):
        for nb in order[k].neighbors:
            if nb is None:
                raise _Bad("a neighbors list contains None")
            if id(nb) not in seen:
                seen.add(id(nb))
                order.append(nb)
        k += 1
    inputs = {id(n) for nodes in ctx["graphs"].values() for n in nodes}
    for node in order:
        if id(node) in inputs:
            raise _Bad(f"the returned graph reuses node {node.val} from the input; every node must be a new copy")
    by_val = {}
    for node in order:
        if type(node.val) is not int or not 1 <= node.val <= len(order) or node.val in by_val:
            raise _Bad(f"the returned graph's node values should be 1 to {len(order)} with no repeats")
        by_val[node.val] = node
    return [[nb.val for nb in by_val[v].neighbors] for v in range(1, len(order) + 1)]


# ------------------------------------------------------------- running tests

def _run_function(spec, tests, start, cls):
    params = spec["params"]
    method = spec["method"]
    for t in range(start, len(tests)):
        args = tests[t]
        try:
            ctx = {"lists": {}, "trees": {}, "graphs": {}, "listRef": spec["listRef"]}
            values = [None] * len(params)
            for i, p in enumerate(params):
                if p["type"]["t"] != "TreeNode-ref":
                    values[i] = _conv(p["type"], args[i], ctx, i)
            for i, p in enumerate(params):
                if p["type"]["t"] == "TreeNode-ref":
                    want = args[i]
                    values[i] = None if want is None else next(n for n in ctx["trees"][p["refIndex"]] if n.val == want)
            fn = getattr(cls(), method)
            began = time.perf_counter()
            result = fn(*values)
            ms = (time.perf_counter() - began) * 1000
            if spec["inplace"] >= 0:
                k = spec["inplace"]
                out = _ser(params[k]["type"], values[k], ctx, params[k]["name"] + " after the call")
            else:
                out = _ser(spec["returns"], result, ctx)
            _emit(t, "ok", ms, json.dumps(out, separators=(",", ":"), allow_nan=False))
        except _Bad as e:
            _emit_error(t, "bad", str(e))
        except Exception as e:
            _emit_error(t, "err", _format_exc(e))


def _run_design(spec, tests, start, cls):
    methods = spec["methods"]
    for t in range(start, len(tests)):
        test = tests[t]
        call = 0
        try:
            results = []
            obj = None
            ms = 0.0
            for call, (op, args) in enumerate(zip(test["ops"], test["args"])):
                ctx = {"lists": {}, "trees": {}, "graphs": {}, "listRef": -1}
                sig = spec["ctor"] if call == 0 else methods[op]["params"]
                values = [_conv(p["type"], a, ctx, None) for p, a in zip(sig, args)]
                if call == 0:
                    began = time.perf_counter()
                    obj = cls(*values)
                    ms += (time.perf_counter() - began) * 1000
                    results.append(None)
                    continue
                fn = getattr(obj, op, None)
                if not callable(fn):
                    raise AttributeError(f"{spec['className']} has no method {op}")
                began = time.perf_counter()
                r = fn(*values)
                ms += (time.perf_counter() - began) * 1000
                ret = methods[op]["returns"]
                results.append(None if ret["t"] == "void" else _ser(ret, r, ctx, f"{op}() result"))
            _emit(t, "ok", ms, json.dumps(results, separators=(",", ":"), allow_nan=False))
        except _Bad as e:
            _emit_error(t, "bad", str(e), call)
        except Exception as e:
            _emit_error(t, "err", _format_exc(e), call)


def _main(spec, tests, source):
    start = int(sys.argv[1]) if len(sys.argv) > 1 else 0
    ns = {"__name__": "solution", "List": List, "Optional": Optional}
    for name in spec["predefine"]:
        ns[name] = _PREDEFINED[name]
    try:
        exec(compile(source, "solution.py", "exec"), ns)
    except BaseException as e:
        _emit_error(-1, "fatal", "solution.py failed to load: " + _format_exc(e))
        return
    if spec["kind"] == "function":
        cls = ns.get("Solution")
        if not isinstance(cls, type):
            _emit_error(-1, "fatal", "solution.py does not define class Solution")
            return
        if not callable(getattr(cls, spec["method"], None)):
            _emit_error(-1, "fatal", f"class Solution has no method {spec['method']}")
            return
        _run_function(spec, tests, start, cls)
    else:
        cls = ns.get(spec["className"])
        if not isinstance(cls, type):
            _emit_error(-1, "fatal", f"solution.py does not define class {spec['className']}")
            return
        _run_design(spec, tests, start, cls)
