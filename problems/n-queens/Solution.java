class Solution {
    private List<List<String>> result;
    private int[] queenCol;     // queenCol[r] is the column of the queen in row r
    private boolean[] colUsed;
    private boolean[] diagUsed; // squares on one diagonal share row - col
    private boolean[] antiUsed; // squares on the other share row + col

    public List<List<String>> solveNQueens(int n) {
        result = new ArrayList<>();
        queenCol = new int[n];
        colUsed = new boolean[n];
        diagUsed = new boolean[2 * n - 1];
        antiUsed = new boolean[2 * n - 1];
        backtrack(0, n);
        return result;
    }

    private void backtrack(int row, int n) {
        if (row == n) {
            List<String> board = new ArrayList<>();
            for (int r = 0; r < n; r++) {
                char[] line = new char[n];
                Arrays.fill(line, '.');
                line[queenCol[r]] = 'Q';
                board.add(new String(line));
            }
            result.add(board);
            return;
        }
        for (int c = 0; c < n; c++) {
            int d = row - c + n - 1;
            int a = row + c;
            if (colUsed[c] || diagUsed[d] || antiUsed[a]) {
                continue; // attacked by a queen in an earlier row
            }
            colUsed[c] = diagUsed[d] = antiUsed[a] = true;
            queenCol[row] = c;
            backtrack(row + 1, n);
            colUsed[c] = diagUsed[d] = antiUsed[a] = false;
        }
    }
}
