class Solution {
public:
    int minimumEffortPath(vector<vector<int>>& heights) {
        int rows = heights.size(), cols = heights[0].size();
        const int directions[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        // effort[r][c] = smallest effort of any route found so far to (r, c)
        vector<vector<int>> effort(rows, vector<int>(cols, INT_MAX));
        effort[0][0] = 0;
        // {effort, row, col}, smallest effort first
        priority_queue<array<int, 3>, vector<array<int, 3>>, greater<array<int, 3>>> heap;
        heap.push({0, 0, 0});
        while (!heap.empty()) {
            auto [e, r, c] = heap.top();
            heap.pop();
            if (r == rows - 1 && c == cols - 1) {
                return e;
            }
            if (e > effort[r][c]) {
                continue; // an old entry; this cell was reached with less effort
            }
            for (auto& d : directions) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                    // a route's effort is its biggest step, so combine with max, not +
                    int newEffort = max(e, abs(heights[nr][nc] - heights[r][c]));
                    if (newEffort < effort[nr][nc]) {
                        effort[nr][nc] = newEffort;
                        heap.push({newEffort, nr, nc});
                    }
                }
            }
        }
        return 0;
    }
};
