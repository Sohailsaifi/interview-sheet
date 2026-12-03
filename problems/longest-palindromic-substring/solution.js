/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (s) {
  const n = s.length;
  let bestStart = 0;
  let bestLen = 1;
  for (let center = 0; center < n; center++) {
    // odd lengths sit on one letter, even lengths between two letters
    for (const width of [0, 1]) {
      let lo = center;
      let hi = center + width;
      // s[lo..hi] is a palindrome when s[lo] === s[hi] and s[lo + 1..hi - 1] is one
      while (lo >= 0 && hi < n && s[lo] === s[hi]) {
        lo--;
        hi++;
      }
      // the loop stopped one step past each end
      if (hi - lo - 1 > bestLen) {
        bestStart = lo + 1;
        bestLen = hi - lo - 1;
      }
    }
  }
  return s.slice(bestStart, bestStart + bestLen);
};
