/**
 * @param {number[][]} graph
 * @return {number[]}
 */
var eventualSafeNodes = function (graph) {
  const n = graph.length;
  const pointsHere = Array.from({ length: n }, () => []); // v -> nodes with an edge into v
  const unconfirmed = graph.map((next) => next.length); // edges not yet known to lead to safety
  for (let u = 0; u < n; u++) {
    for (const v of graph[u]) {
      pointsHere[v].push(u);
    }
  }

  const queue = [];
  for (let u = 0; u < n; u++) {
    if (unconfirmed[u] === 0) {
      queue.push(u); // terminal nodes are safe
    }
  }
  const safe = new Array(n).fill(false);
  for (let head = 0; head < queue.length; head++) {
    const v = queue[head];
    safe[v] = true;
    for (const u of pointsHere[v]) {
      unconfirmed[u]--;
      if (unconfirmed[u] === 0) { // every edge of u leads to a safe node
        queue.push(u);
      }
    }
  }

  const result = [];
  for (let u = 0; u < n; u++) {
    if (safe[u]) {
      result.push(u);
    }
  }
  return result;
};
