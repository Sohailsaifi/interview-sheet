/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function (nums) {
  let total = 0;
  for (const x of nums) {
    total += x;
  }
  if (total % 2 === 1) {
    return false;
  }
  const target = total / 2;
  // can[s] is true when some of the numbers seen so far add up to s
  const can = new Array(target + 1).fill(false);
  can[0] = true;
  for (const x of nums) {
    // go downwards so each number is used at most once
    for (let s = target; s >= x; s--) {
      if (can[s - x]) {
        can[s] = true;
      }
    }
  }
  return can[target];
};
