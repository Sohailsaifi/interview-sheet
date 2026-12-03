/**
 * @param {number[]} nums
 * @return {number}
 */
var pivotIndex = function (nums) {
  const total = nums.reduce((sum, num) => sum + num, 0);
  let left = 0; // sum of everything before index i
  for (let i = 0; i < nums.length; i++) {
    const right = total - left - nums[i];
    if (left === right) {
      return i;
    }
    left += nums[i];
  }
  return -1;
};
