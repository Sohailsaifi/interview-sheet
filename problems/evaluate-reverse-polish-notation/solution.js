/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function (tokens) {
  const stack = [];
  for (const token of tokens) {
    if (token === "+" || token === "-" || token === "*" || token === "/") {
      const b = stack.pop(); // right operand comes off first
      const a = stack.pop();
      if (token === "+") {
        stack.push(a + b);
      } else if (token === "-") {
        stack.push(a - b);
      } else if (token === "*") {
        stack.push(a * b);
      } else {
        stack.push(Math.trunc(a / b)); // truncate toward zero
      }
    } else {
      stack.push(Number(token));
    }
  }
  return stack[stack.length - 1];
};
