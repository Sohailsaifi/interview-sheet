/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function (nums, k) {
  // An array used as a deque: dq[head..] are indices whose values decrease.
  const dq = [];
  let head = 0;
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop(); // smaller values can never be a maximum again
    }
    dq.push(i);
    if (dq[head] <= i - k) {
      head++; // the front has slid out of the window
    }
    if (i >= k - 1) {
      result.push(nums[dq[head]]);
    }
  }
  return result;
};
