/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function (nums) {
  // XOR all the indexes 0..n with all the values: every number that is present
  // shows up twice and cancels, so only the missing one is left
  let result = nums.length; // n has no index of its own, so start with it
  for (let i = 0; i < nums.length; i++) {
    result ^= i ^ nums[i];
  }
  return result;
};
