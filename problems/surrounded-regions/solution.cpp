class Solution {
    void markSafe(vector<vector<char>>& board, int r, int c) {
        if (r < 0 || r >= (int) board.size() || c < 0 || c >= (int) board[0].size() || board[r][c] != 'O') {
            return;
        }
        board[r][c] = 'S'; // joined to the edge, so it stays
        markSafe(board, r + 1, c);
        markSafe(board, r - 1, c);
        markSafe(board, r, c + 1);
        markSafe(board, r, c - 1);
    }

public:
    void solve(vector<vector<char>>& board) {
        int rows = board.size();
        int cols = board[0].size();
        for (int r = 0; r < rows; r++) {
            markSafe(board, r, 0);
            markSafe(board, r, cols - 1);
        }
        for (int c = 0; c < cols; c++) {
            markSafe(board, 0, c);
            markSafe(board, rows - 1, c);
        }

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (board[r][c] == 'O') {
                    board[r][c] = 'X'; // never reached from the edge: captured
                } else if (board[r][c] == 'S') {
                    board[r][c] = 'O';
                }
            }
        }
    }
};
