/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function (s) {
  const n = s.length;
  let count = 0;
  for (let center = 0; center < n; center++) {
    // odd lengths sit on one letter, even lengths between two letters
    for (const width of [0, 1]) {
      let lo = center;
      let hi = center + width;
      // s[lo..hi] is a palindrome when s[lo] === s[hi] and s[lo + 1..hi - 1] is one,
      // so every successful step outward finds one more palindrome
      while (lo >= 0 && hi < n && s[lo] === s[hi]) {
        count++;
        lo--;
        hi++;
      }
    }
  }
  return count;
};
