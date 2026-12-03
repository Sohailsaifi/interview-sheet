/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function (edges) {
  const n = edges.length;
  const parent = Array.from({ length: n + 1 }, (_, i) => i); // nodes are numbered 1 to n
  const groupSize = new Array(n + 1).fill(1);

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving: point to the grandparent
      x = parent[x];
    }
    return x;
  };

  const union = (x, y) => {
    let a = find(x);
    let b = find(y);
    if (a === b) {
      return false; // already one group
    }
    if (groupSize[a] < groupSize[b]) {
      [a, b] = [b, a];
    }
    parent[b] = a; // hang the smaller group under the larger one
    groupSize[a] += groupSize[b];
    return true;
  };

  for (const [a, b] of edges) {
    if (!union(a, b)) {
      return [a, b]; // a and b were already joined: this edge closes the cycle
    }
  }
  return [];
};
