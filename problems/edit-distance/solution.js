/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function (word1, word2) {
  const m = word1.length;
  const n = word2.length;
  // dist[i][j] = fewest edits to turn the first i letters of word1 into the first j of word2
  const dist = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) {
    dist[i][0] = i; // delete all i letters
  }
  for (let j = 0; j <= n; j++) {
    dist[0][j] = j; // insert all j letters
  }
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dist[i][j] = dist[i - 1][j - 1]; // last letters match: no edit needed
      } else {
        const del = dist[i - 1][j];
        const ins = dist[i][j - 1];
        const rep = dist[i - 1][j - 1];
        dist[i][j] = 1 + Math.min(del, ins, rep);
      }
    }
  }
  return dist[m][n];
};
