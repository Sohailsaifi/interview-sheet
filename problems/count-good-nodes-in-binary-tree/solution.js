/**
 * @param {TreeNode} root
 * @return {number}
 */
var goodNodes = function (root) {
  // best is the largest value on the path from the root down to node's parent.
  const count = (node, best) => {
    if (node === null) {
      return 0;
    }
    const good = node.val >= best ? 1 : 0;
    best = Math.max(best, node.val);
    return good + count(node.left, best) + count(node.right, best);
  };

  return count(root, root.val);
};
