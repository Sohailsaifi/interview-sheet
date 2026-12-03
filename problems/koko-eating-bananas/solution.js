/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function (piles, h) {
  const hoursNeeded = (k) => {
    let hours = 0;
    for (const pile of piles) {
      hours += Math.ceil(pile / k);
    }
    return hours;
  };
  let lo = 1;
  let hi = Math.max(...piles); // speed max(piles) always works
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (hoursNeeded(mid) <= h) {
      hi = mid; // fast enough: try slower speeds
    } else {
      lo = mid + 1; // too slow
    }
  }
  return lo;
};
