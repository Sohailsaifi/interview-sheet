/**
 * @param {number[][]} isConnected
 * @return {number}
 */
var findCircleNum = function (isConnected) {
  const n = isConnected.length;
  const parent = Array.from({ length: n }, (_, i) => i); // every city starts as its own group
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
      return false; // already one group
    }
    if (groupSize[a] < groupSize[b]) {
      [a, b] = [b, a];
    }
    parent[b] = a; // hang the smaller group under the larger one
    groupSize[a] += groupSize[b];
    return true;
  };

  let provinces = n;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (isConnected[i][j] === 1 && union(i, j)) {
        provinces--; // two provinces became one
      }
    }
  }
  return provinces;
};
