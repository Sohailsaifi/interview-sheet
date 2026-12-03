class Solution {
    private static final int[][] DIRECTIONS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    public int swimInWater(int[][] grid) {
        int n = grid.length;
        // best[r][c] = earliest time found so far at which you can stand on (r, c)
        int[][] best = new int[n][n];
        for (int[] row : best) {
            Arrays.fill(row, Integer.MAX_VALUE);
        }
        best[0][0] = grid[0][0];
        // {time, row, col}, smallest time first
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        heap.add(new int[] {grid[0][0], 0, 0});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int t = top[0], r = top[1], c = top[2];
            if (r == n - 1 && c == n - 1) {
                return t;
            }
            if (t > best[r][c]) {
                continue; // an old entry; this cell was reached earlier
            }
            for (int[] d : DIRECTIONS) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                    // you must wait until the water covers the higher of the two
                    int newTime = Math.max(t, grid[nr][nc]);
                    if (newTime < best[nr][nc]) {
                        best[nr][nc] = newTime;
                        heap.add(new int[] {newTime, nr, nc});
                    }
                }
            }
        }
        return -1;
    }
}
