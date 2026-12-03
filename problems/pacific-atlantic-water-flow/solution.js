/**
 * @param {number[][]} heights
 * @return {number[][]}
 */
var pacificAtlantic = function (heights) {
  const rows = heights.length;
  const cols = heights[0].length;
  const pacific = Array.from({ length: rows }, () => new Array(cols).fill(false));
  const atlantic = Array.from({ length: rows }, () => new Array(cols).fill(false));
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  // Marks every cell whose water can flow down to (r, c), by walking uphill.
  const climb = (r, c, seen) => {
    if (seen[r][c]) {
      return;
    }
    seen[r][c] = true;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && heights[nr][nc] >= heights[r][c]) {
        climb(nr, nc, seen);
      }
    }
  };

  for (let r = 0; r < rows; r++) {
    climb(r, 0, pacific); // left edge
    climb(r, cols - 1, atlantic); // right edge
  }
  for (let c = 0; c < cols; c++) {
    climb(0, c, pacific); // top edge
    climb(rows - 1, c, atlantic); // bottom edge
  }

  const result = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (pacific[r][c] && atlantic[r][c]) {
        result.push([r, c]);
      }
    }
  }
  return result;
};
