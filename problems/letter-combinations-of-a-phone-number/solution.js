/**
 * @param {string} digits
 * @return {string[]}
 */
var letterCombinations = function (digits) {
  if (digits.length === 0) {
    return [];
  }
  const keys = { 2: "abc", 3: "def", 4: "ghi", 5: "jkl", 6: "mno", 7: "pqrs", 8: "tuv", 9: "wxyz" };
  const result = [];
  const current = [];

  const backtrack = (i) => {
    if (i === digits.length) {
      result.push(current.join(""));
      return;
    }
    for (const letter of keys[digits[i]]) {
      current.push(letter); // choose a letter for digit i
      backtrack(i + 1);
      current.pop(); // undo it
    }
  };

  backtrack(0);
  return result;
};
