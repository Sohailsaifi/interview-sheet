/**
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleArea = function (heights) {
  const n = heights.length;
  const stack = []; // indexes of bars, heights increasing from bottom to top
  let best = 0;
  for (let i = 0; i <= n; i++) {
    const current = i < n ? heights[i] : 0; // the extra 0 flushes the stack
    while (stack.length > 0 && heights[stack[stack.length - 1]] > current) {
      const height = heights[stack.pop()];
      const left = stack.length > 0 ? stack[stack.length - 1] : -1; // nearest shorter bar on the left
      best = Math.max(best, height * (i - left - 1));
    }
    stack.push(i);
  }
  return best;
};
