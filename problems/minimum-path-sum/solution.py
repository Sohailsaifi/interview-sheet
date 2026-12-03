class Solution:
    def minPathSum(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        # best[r][c] = grid[r][c] + min(best[r - 1][c], best[r][c - 1]); keep only the current row
        best = [0] * cols
        for r in range(rows):
            for c in range(cols):
                if r == 0 and c == 0:
                    best[c] = grid[0][0]
                elif r == 0:
                    best[c] = best[c - 1] + grid[r][c]  # top row: only from the left
                elif c == 0:
                    best[c] = best[c] + grid[r][c]  # left column: only from above
                else:
                    best[c] = min(best[c], best[c - 1]) + grid[r][c]
        return best[cols - 1]
