/**
 * @param {TreeNode} root
 * @return {number}
 */
var diameterOfBinaryTree = function (root) {
  let best = 0;

  const height = (node) => {
    if (node === null) {
      return 0;
    }
    const left = height(node.left);
    const right = height(node.right);
    best = Math.max(best, left + right); // longest path that bends at this node
    return 1 + Math.max(left, right);
  };

  height(root);
  return best;
};
