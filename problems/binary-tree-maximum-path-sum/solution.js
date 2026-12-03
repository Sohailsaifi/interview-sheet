/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxPathSum = function (root) {
  let best = root.val;

  // Best sum of a path that starts at node and goes down one side.
  const gain = (node) => {
    if (node === null) {
      return 0;
    }
    const left = Math.max(gain(node.left), 0); // a negative branch is better left out
    const right = Math.max(gain(node.right), 0);
    best = Math.max(best, node.val + left + right); // the best path that bends at node
    return node.val + Math.max(left, right);
  };

  gain(root);
  return best;
};
