/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
  const counts = new Array(26).fill(0); // letter counts inside the window
  const A = "A".charCodeAt(0);
  let left = 0;
  let maxCount = 0; // highest count of one letter seen in a window so far
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const letter = s.charCodeAt(right) - A;
    counts[letter]++;
    maxCount = Math.max(maxCount, counts[letter]);
    if (right - left + 1 - maxCount > k) {
      // too many changes needed: slide the window one step
      counts[s.charCodeAt(left) - A]--;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
};
