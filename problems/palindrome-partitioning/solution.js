/**
 * @param {string} s
 * @return {string[][]}
 */
var partition = function (s) {
  const result = [];
  const current = [];

  const isPalindrome = (lo, hi) => {
    while (lo < hi) {
      if (s[lo] !== s[hi]) {
        return false;
      }
      lo++;
      hi--;
    }
    return true;
  };

  const backtrack = (start) => {
    if (start === s.length) {
      result.push([...current]);
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (isPalindrome(start, end)) { // only cut off palindromic pieces
        current.push(s.slice(start, end + 1));
        backtrack(end + 1);
        current.pop();
      }
    }
  };

  backtrack(0);
  return result;
};
