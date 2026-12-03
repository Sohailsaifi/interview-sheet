/**
 * @param {number[]} weights
 * @param {number} days
 * @return {number}
 */
var shipWithinDays = function (weights, days) {
  const daysNeeded = (capacity) => {
    let used = 1;
    let load = 0;
    for (const w of weights) {
      if (load + w > capacity) { // doesn't fit: this package starts a new day
        used++;
        load = 0;
      }
      load += w;
    }
    return used;
  };
  let lo = Math.max(...weights); // the heaviest package
  let hi = weights.reduce((sum, w) => sum + w, 0); // everything in one day
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (daysNeeded(mid) <= days) {
      hi = mid; // big enough: try smaller
    } else {
      lo = mid + 1; // too small
    }
  }
  return lo;
};
