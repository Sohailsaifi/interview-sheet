/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function (n) {
  const result = [];
  const current = [];

  const backtrack = (opened, closed) => {
    if (current.length === 2 * n) {
      result.push(current.join(""));
      return;
    }
    if (opened < n) { // room for another "("
      current.push("(");
      backtrack(opened + 1, closed);
      current.pop();
    }
    if (closed < opened) { // a ")" must close an earlier "("
      current.push(")");
      backtrack(opened, closed + 1);
      current.pop();
    }
  };

  backtrack(0, 0);
  return result;
};
