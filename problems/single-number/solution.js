/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
  let result = 0;
  for (const x of nums) {
    result ^= x; // x ^ x = 0, so every pair cancels out
  }
  return result;
};
