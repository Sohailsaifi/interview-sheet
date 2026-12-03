class Solution {
public:
    int longestCommonSubsequence(string text1, string text2) {
        int m = text1.size(), n = text2.size();
        // lcs[i][j] = LCS length of the first i letters of text1 and the first j letters of text2
        vector<vector<int>> lcs(m + 1, vector<int>(n + 1, 0));
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1[i - 1] == text2[j - 1]) {
                    lcs[i][j] = lcs[i - 1][j - 1] + 1; // both last letters join the subsequence
                } else {
                    lcs[i][j] = max(lcs[i - 1][j], lcs[i][j - 1]); // drop one of the last letters
                }
            }
        }
        return lcs[m][n];
    }
};
