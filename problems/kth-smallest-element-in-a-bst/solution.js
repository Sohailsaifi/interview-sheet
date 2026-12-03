/**
 * @param {TreeNode} root
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function (root, k) {
  const stack = [];
  let node = root;
  while (true) {
    while (node !== null) { // go as far left as possible
      stack.push(node);
      node = node.left;
    }
    node = stack.pop(); // the next smallest value
    k--;
    if (k === 0) {
      return node.val;
    }
    node = node.right;
  }
};
