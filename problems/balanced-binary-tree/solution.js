/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isBalanced = function (root) {
  // The subtree's height, or -1 if it is not balanced.
  const height = (node) => {
    if (node === null) {
      return 0;
    }
    const left = height(node.left);
    if (left === -1) {
      return -1;
    }
    const right = height(node.right);
    if (right === -1) {
      return -1;
    }
    if (Math.abs(left - right) > 1) {
      return -1;
    }
    return 1 + Math.max(left, right);
  };

  return height(root) !== -1;
};
