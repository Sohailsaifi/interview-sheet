class Solution {
    public boolean isValidSudoku(char[][] board) {
        // seen[group][d] is true once digit d + 1 appeared in that row, column or box
        boolean[][] rows = new boolean[9][9];
        boolean[][] cols = new boolean[9][9];
        boolean[][] boxes = new boolean[9][9];
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') {
                    continue;
                }
                int d = board[r][c] - '1'; // '1'..'9' -> 0..8
                int b = (r / 3) * 3 + c / 3; // boxes are numbered 0 to 8
                if (rows[r][d] || cols[c][d] || boxes[b][d]) {
                    return false;
                }
                rows[r][d] = true;
                cols[c][d] = true;
                boxes[b][d] = true;
            }
        }
        return true;
    }
}
