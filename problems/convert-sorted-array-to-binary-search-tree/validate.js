// Many balanced BSTs are correct, so this checks the tree instead of comparing it.
// args = [nums]; output is the tree in LeetCode level order, null for a missing child.
module.exports = function (args, output) {
  const [nums] = args;
  if (!Array.isArray(output)) return "the answer should be a tree in level order";
  if (output.length === 0) return nums.length === 0 ? true : `the tree is empty but nums has ${nums.length} values`;
  if (output[0] === null) return "the root can't be null";

  // Rebuild the tree: each real node, in level order, takes the next two entries as its children.
  const val = [];
  const left = [];
  const right = [];
  const add = (v) => {
    val.push(v);
    left.push(-1);
    right.push(-1);
    return val.length - 1;
  };
  add(output[0]);
  let i = 1;
  for (let q = 0; q < val.length && i < output.length; q++) {
    if (i < output.length && output[i] !== null) left[q] = add(output[i]);
    i++;
    if (i < output.length && output[i] !== null) right[q] = add(output[i]);
    i++;
  }
  for (const v of val) if (!Number.isInteger(v)) return `${JSON.stringify(v)} is not an integer`;
  if (val.length !== nums.length) return `the tree has ${val.length} nodes, expected ${nums.length}`;

  // An in-order walk must give back nums exactly: then it is a BST of the same values.
  const stack = [];
  let node = 0;
  let k = 0;
  while (stack.length > 0 || node !== -1) {
    while (node !== -1) {
      stack.push(node);
      node = left[node];
    }
    node = stack.pop();
    if (val[node] !== nums[k]) return `in-order position ${k} holds ${val[node]} but nums[${k}] is ${nums[k]}, so this is not a BST of nums`;
    k++;
    node = right[node];
  }

  // Heights bottom-up: in level order every child comes after its parent.
  const height = new Array(val.length).fill(0);
  for (let v = val.length - 1; v >= 0; v--) {
    const hl = left[v] === -1 ? 0 : height[left[v]];
    const hr = right[v] === -1 ? 0 : height[right[v]];
    if (Math.abs(hl - hr) > 1) return `node ${val[v]} has subtrees of heights ${hl} and ${hr}, so the tree is not height-balanced`;
    height[v] = 1 + Math.max(hl, hr);
  }
  return true;
};
