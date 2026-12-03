/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function (s1, s2) {
  const m = s1.length;
  if (m > s2.length) {
    return false;
  }
  const a = "a".charCodeAt(0);
  const need = new Array(26).fill(0); // letter counts of s1
  const inWindow = new Array(26).fill(0); // letter counts of the current block of s2
  for (let i = 0; i < m; i++) {
    need[s1.charCodeAt(i) - a]++;
    inWindow[s2.charCodeAt(i) - a]++;
  }
  const same = () => need.every((count, i) => count === inWindow[i]);
  if (same()) {
    return true;
  }
  for (let right = m; right < s2.length; right++) {
    inWindow[s2.charCodeAt(right) - a]++; // letter entering
    inWindow[s2.charCodeAt(right - m) - a]--; // letter leaving
    if (same()) {
      return true;
    }
  }
  return false;
};
