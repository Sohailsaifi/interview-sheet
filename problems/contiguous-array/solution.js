/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxLength = function (nums) {
  const first = new Map([[0, -1]]); // balance -> first index where it appeared
  let balance = 0; // (number of 1s) - (number of 0s) so far
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    balance += nums[i] === 1 ? 1 : -1;
    if (first.has(balance)) {
      best = Math.max(best, i - first.get(balance));
    } else {
      first.set(balance, i);
    }
  }
  return best;
};
