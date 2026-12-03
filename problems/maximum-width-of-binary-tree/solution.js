/**
 * @param {TreeNode} root
 * @return {number}
 */
var widthOfBinaryTree = function (root) {
  if (root === null) {
    return 0;
  }
  let best = 0;
  // `level` plays the role of the queue: [node, position as if the tree were complete].
  // Renumbering keeps positions below 2^32, which JS numbers hold exactly.
  let level = [[root, 0]];
  while (level.length > 0) {
    const first = level[0][1]; // position of the level's leftmost node
    const next = [];
    let pos = 0;
    for (const [node, position] of level) {
      pos = position - first; // renumber so the level starts at 0
      if (node.left !== null) {
        next.push([node.left, 2 * pos]);
      }
      if (node.right !== null) {
        next.push([node.right, 2 * pos + 1]);
      }
    }
    best = Math.max(best, pos + 1); // pos is now the last node's renumbered position
    level = next;
  }
  return best;
};
