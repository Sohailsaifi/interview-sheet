/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  // hi and lo: largest and smallest product of a subarray ending at the current number
  let hi = nums[0];
  let lo = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    // start fresh at x, or extend the best or the worst run;
    // a negative x turns the smallest product into the largest
    const withHi = hi * x;
    const withLo = lo * x;
    hi = Math.max(x, withHi, withLo);
    lo = Math.min(x, withHi, withLo);
    best = Math.max(best, hi);
  }
  return best;
};
