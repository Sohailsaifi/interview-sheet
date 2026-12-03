/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var rightSideView = function (root) {
  const view = [];
  if (root === null) {
    return view;
  }
  // `level` plays the role of the queue: it holds exactly one level at a time.
  let level = [root];
  while (level.length > 0) {
    view.push(level[level.length - 1].val); // last node of the level: visible from the right
    const next = [];
    for (const node of level) {
      if (node.left !== null) {
        next.push(node.left);
      }
      if (node.right !== null) {
        next.push(node.right);
      }
    }
    level = next;
  }
  return view;
};
