/**
 * @param {number[]} nums
 * @return {number}
 */
var lengthOfLIS = function (nums) {
  const n = nums.length;
  // length[i] = longest strictly increasing subsequence that ends at nums[i]
  // length[i] = 1 + max(length[j]) over every j < i with nums[j] < nums[i]
  const length = new Array(n).fill(1);
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i] && length[j] + 1 > length[i]) {
        length[i] = length[j] + 1;
      }
    }
    best = Math.max(best, length[i]);
  }
  return best;
};
