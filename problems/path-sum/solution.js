/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {boolean}
 */
var hasPathSum = function (root, targetSum) {
  if (root === null) {
    return false;
  }
  const remaining = targetSum - root.val;
  if (root.left === null && root.right === null) {
    return remaining === 0; // a leaf: the path ends here
  }
  return hasPathSum(root.left, remaining) || hasPathSum(root.right, remaining);
};
