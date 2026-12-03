/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var checkSubarraySum = function (nums, k) {
  const first = new Map([[0, -1]]); // remainder -> first index where the prefix sum had it
  let rem = 0;
  for (let i = 0; i < nums.length; i++) {
    rem = (rem + nums[i]) % k;
    if (!first.has(rem)) {
      first.set(rem, i); // keep only the earliest index
    } else if (i - first.get(rem) >= 2) {
      return true;
    }
  }
  return false;
};
