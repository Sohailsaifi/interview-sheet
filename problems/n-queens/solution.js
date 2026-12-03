/**
 * @param {number} n
 * @return {string[][]}
 */
var solveNQueens = function (n) {
  const result = [];
  const queenCol = new Array(n).fill(0); // queenCol[r] is the column of the queen in row r
  const colUsed = new Array(n).fill(false);
  const diagUsed = new Array(2 * n - 1).fill(false); // squares on one diagonal share row - col
  const antiUsed = new Array(2 * n - 1).fill(false); // squares on the other share row + col

  const backtrack = (row) => {
    if (row === n) {
      result.push(queenCol.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - c - 1)));
      return;
    }
    for (let c = 0; c < n; c++) {
      const d = row - c + n - 1;
      const a = row + c;
      if (colUsed[c] || diagUsed[d] || antiUsed[a]) {
        continue; // attacked by a queen in an earlier row
      }
      colUsed[c] = diagUsed[d] = antiUsed[a] = true;
      queenCol[row] = c;
      backtrack(row + 1);
      colUsed[c] = diagUsed[d] = antiUsed[a] = false;
    }
  };

  backtrack(0);
  return result;
};
