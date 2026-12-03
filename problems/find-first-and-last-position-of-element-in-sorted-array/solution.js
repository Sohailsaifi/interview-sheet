/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function (nums, target) {
  // First index whose value is at least x, or nums.length if there is none.
  const lowerBound = (x) => {
    let lo = 0;
    let hi = nums.length;
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      if (nums[mid] < x) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    return lo;
  };
  const first = lowerBound(target);
  if (first === nums.length || nums[first] !== target) {
    return [-1, -1];
  }
  const last = lowerBound(target + 1) - 1;
  return [first, last];
};
