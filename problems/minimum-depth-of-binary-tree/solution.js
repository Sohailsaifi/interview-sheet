/**
 * @param {TreeNode} root
 * @return {number}
 */
var minDepth = function (root) {
  if (root === null) {
    return 0;
  }
  // `level` plays the role of the queue: it holds exactly one level at a time.
  let level = [root];
  let depth = 1;
  while (level.length > 0) {
    const next = [];
    for (const node of level) {
      if (node.left === null && node.right === null) {
        return depth; // the first leaf is the shallowest one
      }
      if (node.left !== null) {
        next.push(node.left);
      }
      if (node.right !== null) {
        next.push(node.right);
      }
    }
    level = next;
    depth++;
  }
  return depth;
};
