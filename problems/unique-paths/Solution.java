class Solution {
    public int uniquePaths(int m, int n) {
        // paths[r][c] = paths[r - 1][c] + paths[r][c - 1]; keep only the current row
        int[] row = new int[n];
        Arrays.fill(row, 1); // the top row: one way to reach each cell (keep moving right)
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) {
                row[c] += row[c - 1]; // old row[c] is from above, row[c - 1] is from the left
            }
        }
        return row[n - 1];
    }
}
