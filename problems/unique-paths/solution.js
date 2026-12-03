/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function (m, n) {
  // paths[r][c] = paths[r - 1][c] + paths[r][c - 1]; keep only the current row
  const row = new Array(n).fill(1); // the top row: one way to reach each cell (keep moving right)
  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      row[c] += row[c - 1]; // old row[c] is from above, row[c - 1] is from the left
    }
  }
  return row[n - 1];
};
