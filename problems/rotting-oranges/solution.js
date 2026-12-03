/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function (grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let level = []; // the oranges that became rotten in the last minute
  let fresh = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) {
        level.push([r, c]); // every rotten orange starts spreading at minute 0
      } else if (grid[r][c] === 1) {
        fresh++;
      }
    }
  }

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let minutes = 0;
  while (level.length > 0 && fresh > 0) {
    minutes++;
    const next = []; // one level of the BFS is one minute
    for (const [r, c] of level) {
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;
          fresh--;
          next.push([nr, nc]);
        }
      }
    }
    level = next;
  }
  return fresh === 0 ? minutes : -1;
};
