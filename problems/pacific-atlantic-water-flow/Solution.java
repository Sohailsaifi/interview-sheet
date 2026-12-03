class Solution {
    private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    private int[][] heights;
    private int rows;
    private int cols;

    public List<List<Integer>> pacificAtlantic(int[][] heights) {
        this.heights = heights;
        rows = heights.length;
        cols = heights[0].length;
        boolean[][] pacific = new boolean[rows][cols];
        boolean[][] atlantic = new boolean[rows][cols];
        for (int r = 0; r < rows; r++) {
            climb(r, 0, pacific);         // left edge
            climb(r, cols - 1, atlantic); // right edge
        }
        for (int c = 0; c < cols; c++) {
            climb(0, c, pacific);         // top edge
            climb(rows - 1, c, atlantic); // bottom edge
        }

        List<List<Integer>> result = new ArrayList<>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (pacific[r][c] && atlantic[r][c]) {
                    result.add(Arrays.asList(r, c));
                }
            }
        }
        return result;
    }

    // Marks every cell whose water can flow down to (r, c), by walking uphill.
    private void climb(int r, int c, boolean[][] seen) {
        if (seen[r][c]) {
            return;
        }
        seen[r][c] = true;
        for (int[] d : DIRS) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && heights[nr][nc] >= heights[r][c]) {
                climb(nr, nc, seen);
            }
        }
    }
}
