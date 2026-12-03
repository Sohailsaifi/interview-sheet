/**
 * @param {number[][]} intervals
 * @return {number}
 */
var eraseOverlapIntervals = function (intervals) {
  intervals.sort((a, b) => a[1] - b[1]); // earliest end first
  let removed = 0;
  let lastEnd = intervals[0][1];
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] >= lastEnd) {
      lastEnd = intervals[i][1]; // no overlap: keep it
    } else {
      removed++; // overlaps a kept interval
    }
  }
  return removed;
};
