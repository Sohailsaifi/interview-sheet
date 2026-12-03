/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function (s, wordDict) {
  const words = new Set(wordDict);
  let longest = 0;
  for (const w of wordDict) {
    longest = Math.max(longest, w.length);
  }
  const n = s.length;
  // can[i] is true when the first i characters split into dictionary words
  const can = new Array(n + 1).fill(false);
  can[0] = true; // the empty prefix needs no words
  for (let i = 1; i <= n; i++) {
    // the last word is s.slice(j, i); it can't be longer than the longest word
    for (let j = Math.max(0, i - longest); j < i; j++) {
      if (can[j] && words.has(s.slice(j, i))) {
        can[i] = true;
        break;
      }
    }
  }
  return can[n];
};
