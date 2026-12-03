/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var levelOrder = function (root) {
  const levels = [];
  if (root === null) {
    return levels;
  }
  // `level` plays the role of the queue: it holds exactly one level at a time.
  let level = [root];
  while (level.length > 0) {
    const next = [];
    const values = [];
    for (const node of level) {
      values.push(node.val);
      if (node.left !== null) {
        next.push(node.left);
      }
      if (node.right !== null) {
        next.push(node.right);
      }
    }
    levels.push(values);
    level = next;
  }
  return levels;
};
