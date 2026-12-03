/**
 * @param {string} text1
 * @param {string} text2
 * @return {number}
 */
var longestCommonSubsequence = function (text1, text2) {
  const m = text1.length;
  const n = text2.length;
  // lcs[i][j] = LCS length of the first i letters of text1 and the first j letters of text2
  const lcs = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        lcs[i][j] = lcs[i - 1][j - 1] + 1; // both last letters join the subsequence
      } else {
        lcs[i][j] = Math.max(lcs[i - 1][j], lcs[i][j - 1]); // drop one of the last letters
      }
    }
  }
  return lcs[m][n];
};
