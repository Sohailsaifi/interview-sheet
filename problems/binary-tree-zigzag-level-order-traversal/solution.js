/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var zigzagLevelOrder = function (root) {
  const levels = [];
  if (root === null) {
    return levels;
  }
  // `level` plays the role of the queue: it holds exactly one level at a time.
  let level = [root];
  let leftToRight = true;
  while (level.length > 0) {
    const next = [];
    const values = [];
    for (const node of level) {
      values.push(node.val);
      // Children always go in left before right; only the output order changes.
      if (node.left !== null) {
        next.push(node.left);
      }
      if (node.right !== null) {
        next.push(node.right);
      }
    }
    if (!leftToRight) {
      values.reverse();
    }
    levels.push(values);
    leftToRight = !leftToRight;
    level = next;
  }
  return levels;
};
