/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function (nums) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] > nums[hi]) {
      lo = mid + 1; // the break, and the minimum, are to the right
    } else {
      hi = mid; // the minimum is at mid or to its left
    }
  }
  return nums[lo];
};
