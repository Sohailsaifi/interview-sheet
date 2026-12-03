/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {number}
 */
var ladderLength = function (beginWord, endWord, wordList) {
  const words = new Set(wordList);
  if (!words.has(endWord)) {
    return 0;
  }
  words.delete(beginWord); // never come back to the start
  const letters = "abcdefghijklmnopqrstuvwxyz";
  let level = [beginWord];
  let length = 1; // beginWord itself is the first word of the ladder
  while (level.length > 0) {
    const nextLevel = [];
    for (const word of level) {
      if (word === endWord) {
        return length;
      }
      for (let i = 0; i < word.length; i++) {
        for (const letter of letters) {
          const next = word.slice(0, i) + letter + word.slice(i + 1);
          if (words.has(next)) {
            words.delete(next); // removing it marks it as visited
            nextLevel.push(next);
          }
        }
      }
    }
    level = nextLevel;
    length++;
  }
  return 0;
};
