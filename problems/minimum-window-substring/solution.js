/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var minWindow = function (s, t) {
  const need = new Array(128).fill(0); // how many more of each character the window needs
  for (let i = 0; i < t.length; i++) {
    need[t.charCodeAt(i)]++;
  }
  let missing = t.length; // required characters not yet covered
  let left = 0;
  let bestStart = 0;
  let bestLen = Infinity;
  for (let right = 0; right < s.length; right++) {
    const ch = s.charCodeAt(right);
    if (need[ch] > 0) {
      missing--;
    }
    need[ch]--;
    while (missing === 0) { // the window covers t: try to shrink it
      if (right - left + 1 < bestLen) {
        bestStart = left;
        bestLen = right - left + 1;
      }
      const out = s.charCodeAt(left);
      need[out]++;
      if (need[out] > 0) {
        missing++; // we just gave away a required character
      }
      left++;
    }
  }
  return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
};
