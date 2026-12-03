class Solution {
    vector<vector<string>> result;
    vector<int> queenCol; // queenCol[r] is the column of the queen in row r
    vector<bool> colUsed;
    vector<bool> diagUsed; // squares on one diagonal share row - col
    vector<bool> antiUsed; // squares on the other share row + col

    void backtrack(int row, int n) {
        if (row == n) {
            vector<string> board(n, string(n, '.'));
            for (int r = 0; r < n; r++) {
                board[r][queenCol[r]] = 'Q';
            }
            result.push_back(board);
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

public:
    vector<vector<string>> solveNQueens(int n) {
        result.clear();
        queenCol.assign(n, 0);
        colUsed.assign(n, false);
        diagUsed.assign(2 * n - 1, false);
        antiUsed.assign(2 * n - 1, false);
        backtrack(0, n);
        return result;
    }
};
