class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        # paths[r][c] = paths[r - 1][c] + paths[r][c - 1]; keep only the current row
        row = [1] * n  # the top row: one way to reach each cell (keep moving right)
        for _ in range(1, m):
            for c in range(1, n):
                row[c] += row[c - 1]  # old row[c] is from above, row[c - 1] is from the left
        return row[n - 1]
