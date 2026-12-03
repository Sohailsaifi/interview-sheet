/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function (s) {
  const n = s.length;
  // ways[i] = ways to decode the first i characters; the empty prefix has 1 way
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  for (let i = 1; i <= n; i++) {
    if (s[i - 1] !== "0") { // the last character alone is a letter from 1 to 9
      ways[i] += ways[i - 1];
    }
    if (i >= 2) {
      const pair = Number(s.slice(i - 2, i));
      if (pair >= 10 && pair <= 26) { // the last two characters form 10 to 26
        ways[i] += ways[i - 2];
      }
    }
  }
  return ways[n];
};
