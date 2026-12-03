class Solution {
    int rows = 0;
    int cols = 0;

    // Marks every cell whose water can flow down to (r, c), by walking uphill.
    void climb(const vector<vector<int>>& heights, int r, int c, vector<vector<bool>>& seen) {
        if (seen[r][c]) {
            return;
        }
        seen[r][c] = true;
        const int dr[4] = {1, -1, 0, 0};
        const int dc[4] = {0, 0, 1, -1};
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k];
            int nc = c + dc[k];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && heights[nr][nc] >= heights[r][c]) {
                climb(heights, nr, nc, seen);
            }
        }
    }

public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        rows = heights.size();
        cols = heights[0].size();
        vector<vector<bool>> pacific(rows, vector<bool>(cols, false));
        vector<vector<bool>> atlantic(rows, vector<bool>(cols, false));
        for (int r = 0; r < rows; r++) {
            climb(heights, r, 0, pacific);         // left edge
            climb(heights, r, cols - 1, atlantic); // right edge
        }
        for (int c = 0; c < cols; c++) {
            climb(heights, 0, c, pacific);         // top edge
            climb(heights, rows - 1, c, atlantic); // bottom edge
        }

        vector<vector<int>> result;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (pacific[r][c] && atlantic[r][c]) {
                    result.push_back({r, c});
                }
            }
        }
        return result;
    }
};
