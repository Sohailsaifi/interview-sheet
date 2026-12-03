/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function (nums, k) {
  const count = new Map([[0, 1]]); // prefix sum -> how many times it has appeared
  let prefix = 0;
  let answer = 0;
  for (const num of nums) {
    prefix += num;
    answer += count.get(prefix - k) || 0;
    count.set(prefix, (count.get(prefix) || 0) + 1);
  }
  return answer;
};
