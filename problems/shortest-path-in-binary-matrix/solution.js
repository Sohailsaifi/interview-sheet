/**
 * @param {number[][]} grid
 * @return {number}
 */
var shortestPathBinaryMatrix = function (grid) {
  const n = grid.length;
  if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) {
    return -1;
  }
  const directions = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  // dist[r][c] = cells on the shortest path to (r, c); 0 means not reached yet
  const dist = Array.from({ length: n }, () => new Array(n).fill(0));
  dist[0][0] = 1;
  // Reading the queue with an index avoids shift(), which is O(n) per call.
  const queue = [[0, 0]];
  for (let head = 0; head < queue.length; head++) {
    const [r, c] = queue[head];
    if (r === n - 1 && c === n - 1) {
      return dist[r][c];
    }
    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 0 && dist[nr][nc] === 0) {
        dist[nr][nc] = dist[r][c] + 1; // mark it now, so it joins the queue only once
        queue.push([nr, nc]);
      }
    }
  }
  return -1;
};
