class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length();
        // dist[i][j] = fewest edits to turn the first i letters of word1 into the first j of word2
        int[][] dist = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) {
            dist[i][0] = i; // delete all i letters
        }
        for (int j = 0; j <= n; j++) {
            dist[0][j] = j; // insert all j letters
        }
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dist[i][j] = dist[i - 1][j - 1]; // last letters match: no edit needed
                } else {
                    int delete = dist[i - 1][j];
                    int insert = dist[i][j - 1];
                    int replace = dist[i - 1][j - 1];
                    dist[i][j] = 1 + Math.min(replace, Math.min(delete, insert));
                }
            }
        }
        return dist[m][n];
    }
}
