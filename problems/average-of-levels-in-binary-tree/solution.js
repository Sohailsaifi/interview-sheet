/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var averageOfLevels = function (root) {
  const averages = [];
  if (root === null) {
    return averages;
  }
  // `level` plays the role of the queue: it holds exactly one level at a time.
  let level = [root];
  while (level.length > 0) {
    const next = [];
    let sum = 0; // JS numbers are doubles, exact for these sums
    for (const node of level) {
      sum += node.val;
      if (node.left !== null) {
        next.push(node.left);
      }
      if (node.right !== null) {
        next.push(node.right);
      }
    }
    averages.push(sum / level.length);
    level = next;
  }
  return averages;
};
