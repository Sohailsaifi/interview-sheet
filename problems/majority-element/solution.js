/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
  const counts = new Map(); // value -> how many times we have seen it
  for (const num of nums) {
    const count = (counts.get(num) || 0) + 1;
    counts.set(num, count);
    if (count > nums.length / 2) {
      return num;
    }
  }
  return -1; // not reached: a majority value always exists
};
