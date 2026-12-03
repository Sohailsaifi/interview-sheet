class Solution {
public:
    int minDistance(string word1, string word2) {
        int m = word1.size(), n = word2.size();
        // dist[i][j] = fewest edits to turn the first i letters of word1 into the first j of word2
        vector<vector<int>> dist(m + 1, vector<int>(n + 1, 0));
        for (int i = 0; i <= m; i++) {
            dist[i][0] = i; // delete all i letters
        }
        for (int j = 0; j <= n; j++) {
            dist[0][j] = j; // insert all j letters
        }
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1[i - 1] == word2[j - 1]) {
                    dist[i][j] = dist[i - 1][j - 1]; // last letters match: no edit needed
                } else {
                    int del = dist[i - 1][j];
                    int ins = dist[i][j - 1];
                    int rep = dist[i - 1][j - 1];
                    dist[i][j] = 1 + min({del, ins, rep});
                }
            }
        }
        return dist[m][n];
    }
};
