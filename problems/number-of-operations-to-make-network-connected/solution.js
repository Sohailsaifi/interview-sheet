/**
 * @param {number} n
 * @param {number[][]} connections
 * @return {number}
 */
var makeConnected = function (n, connections) {
  if (connections.length < n - 1) {
    return -1; // not enough cables to connect n computers
  }
  const parent = Array.from({ length: n }, (_, i) => i);
  const groupSize = new Array(n).fill(1);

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
      return false; // already one group: this cable is spare
    }
    if (groupSize[a] < groupSize[b]) {
      [a, b] = [b, a];
    }
    parent[b] = a; // hang the smaller group under the larger one
    groupSize[a] += groupSize[b];
    return true;
  };

  let groups = n;
  for (const [a, b] of connections) {
    if (union(a, b)) {
      groups--;
    }
  }
  return groups - 1; // one move joins two groups
};
