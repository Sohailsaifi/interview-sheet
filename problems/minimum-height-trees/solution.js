/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var findMinHeightTrees = function (n, edges) {
  if (n === 1) {
    return [0];
  }
  const neighbors = Array.from({ length: n }, () => []);
  const degree = new Array(n).fill(0);
  for (const [a, b] of edges) {
    neighbors[a].push(b);
    neighbors[b].push(a);
    degree[a]++;
    degree[b]++;
  }

  let leaves = [];
  for (let v = 0; v < n; v++) {
    if (degree[v] === 1) {
      leaves.push(v);
    }
  }
  let remaining = n;
  while (remaining > 2) {
    remaining -= leaves.length; // peel off the whole layer at once
    const nextLeaves = [];
    for (const leaf of leaves) {
      for (const nb of neighbors[leaf]) {
        degree[nb]--;
        if (degree[nb] === 1) { // nb just became a leaf
          nextLeaves.push(nb);
        }
      }
    }
    leaves = nextLeaves;
  }
  return leaves;
};
