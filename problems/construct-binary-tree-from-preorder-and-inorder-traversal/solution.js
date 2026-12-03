/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function (preorder, inorder) {
  const where = new Map(); // value -> its index in inorder
  inorder.forEach((value, i) => where.set(value, i));
  let nextRoot = 0; // preorder[nextRoot] is the root of the next subtree to build

  // Builds the subtree whose values are inorder[lo..hi].
  const build = (lo, hi) => {
    if (lo > hi) {
      return null;
    }
    const node = new TreeNode(preorder[nextRoot++]);
    const mid = where.get(node.val);
    node.left = build(lo, mid - 1); // preorder lists the whole left subtree first
    node.right = build(mid + 1, hi);
    return node;
  };

  return build(0, inorder.length - 1);
};
