/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    best = Math.max(best, area);
    // the shorter line can't do better with any closer partner
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }
  return best;
};
