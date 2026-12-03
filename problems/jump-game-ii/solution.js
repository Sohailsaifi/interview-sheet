/**
 * @param {number[]} nums
 * @return {number}
 */
var jump = function (nums) {
  let jumps = 0;
  let windowEnd = 0; // last index reachable with `jumps` jumps
  let farthest = 0; // farthest index reachable with one more jump
  for (let i = 0; i < nums.length - 1; i++) { // no jump is needed from the last index
    farthest = Math.max(farthest, i + nums[i]);
    if (i === windowEnd) {
      // every index this many jumps can reach has been scanned: take one more jump
      jumps++;
      windowEnd = farthest;
    }
  }
  return jumps;
};
