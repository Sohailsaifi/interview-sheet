/**
 * @param {_Node} node
 * @return {_Node}
 */
var cloneGraph = function (node) {
  const copies = new Map(); // original node -> its copy

  const clone = (original) => {
    if (copies.has(original)) {
      return copies.get(original);
    }
    const copy = new _Node(original.val);
    copies.set(original, copy); // save it before the neighbors, so a cycle stops here
    for (const neighbor of original.neighbors) {
      copy.neighbors.push(clone(neighbor));
    }
    return copy;
  };

  return node ? clone(node) : null;
};
