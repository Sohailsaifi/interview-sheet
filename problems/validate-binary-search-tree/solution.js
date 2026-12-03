/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isValidBST = function (root) {
  // Every value in this subtree must be strictly between low and high.
  const valid = (node, low, high) => {
    if (node === null) {
      return true;
    }
    if (node.val <= low || node.val >= high) {
      return false;
    }
    return valid(node.left, low, node.val) && valid(node.right, node.val, high);
  };

  return valid(root, -Infinity, Infinity);
};
