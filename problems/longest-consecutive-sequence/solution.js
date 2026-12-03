/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function (nums) {
  const values = new Set(nums);
  let best = 0;
  for (const x of values) {
    if (values.has(x - 1)) {
      continue; // x is not the start of a run
    }
    let length = 1;
    while (values.has(x + length)) {
      length++;
    }
    best = Math.max(best, length);
  }
  return best;
};
