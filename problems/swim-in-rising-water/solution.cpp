class Solution {
public:
    int swimInWater(vector<vector<int>>& grid) {
        int n = grid.size();
        const int directions[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        // best[r][c] = earliest time found so far at which you can stand on (r, c)
        vector<vector<int>> best(n, vector<int>(n, INT_MAX));
        best[0][0] = grid[0][0];
        // {time, row, col}, smallest time first
        priority_queue<array<int, 3>, vector<array<int, 3>>, greater<array<int, 3>>> heap;
        heap.push({grid[0][0], 0, 0});
        while (!heap.empty()) {
            auto [t, r, c] = heap.top();
            heap.pop();
            if (r == n - 1 && c == n - 1) {
                return t;
            }
            if (t > best[r][c]) {
                continue; // an old entry; this cell was reached earlier
            }
            for (auto& d : directions) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                    // you must wait until the water covers the higher of the two
                    int newTime = max(t, grid[nr][nc]);
                    if (newTime < best[nr][nc]) {
                        best[nr][nc] = newTime;
                        heap.push({newTime, nr, nc});
                    }
                }
            }
        }
        return -1;
    }
};
