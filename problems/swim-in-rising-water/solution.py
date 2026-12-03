import heapq


class Solution:
    def swimInWater(self, grid: List[List[int]]) -> int:
        n = len(grid)
        # best[r][c] = earliest time found so far at which you can stand on (r, c)
        best = [[float("inf")] * n for _ in range(n)]
        best[0][0] = grid[0][0]
        heap = [(grid[0][0], 0, 0)]  # (time, row, col), smallest time first
        while heap:
            t, r, c = heapq.heappop(heap)
            if r == n - 1 and c == n - 1:
                return t
            if t > best[r][c]:
                continue  # an old entry; this cell was reached earlier
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < n and 0 <= nc < n:
                    # you must wait until the water covers the higher of the two
                    new_time = max(t, grid[nr][nc])
                    if new_time < best[nr][nc]:
                        best[nr][nc] = new_time
                        heapq.heappush(heap, (new_time, nr, nc))
        return -1
