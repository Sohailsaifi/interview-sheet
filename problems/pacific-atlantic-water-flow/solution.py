class Solution:
    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:
        rows, cols = len(heights), len(heights[0])
        pacific = [[False] * cols for _ in range(rows)]
        atlantic = [[False] * cols for _ in range(rows)]

        def climb(r: int, c: int, seen: List[List[bool]]) -> None:
            # Marks every cell whose water can flow down to (r, c), by walking uphill.
            if seen[r][c]:
                return
            seen[r][c] = True
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < rows and 0 <= nc < cols and heights[nr][nc] >= heights[r][c]:
                    climb(nr, nc, seen)

        for r in range(rows):
            climb(r, 0, pacific)          # left edge
            climb(r, cols - 1, atlantic)  # right edge
        for c in range(cols):
            climb(0, c, pacific)          # top edge
            climb(rows - 1, c, atlantic)  # bottom edge

        return [[r, c] for r in range(rows) for c in range(cols) if pacific[r][c] and atlantic[r][c]]
