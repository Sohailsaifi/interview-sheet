class Solution {
public:
    int minPathSum(vector<vector<int>>& grid) {
        int rows = grid.size(), cols = grid[0].size();
        // best[r][c] = grid[r][c] + min(best[r - 1][c], best[r][c - 1]); keep only the current row
        vector<int> best(cols, 0);
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (r == 0 && c == 0) {
                    best[c] = grid[0][0];
                } else if (r == 0) {
                    best[c] = best[c - 1] + grid[r][c]; // top row: only from the left
                } else if (c == 0) {
                    best[c] = best[c] + grid[r][c]; // left column: only from above
                } else {
                    best[c] = min(best[c], best[c - 1]) + grid[r][c];
                }
            }
        }
        return best[cols - 1];
    }
};
