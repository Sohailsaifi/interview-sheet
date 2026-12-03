/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function (intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of sorted) {
    if (merged.length === 0 || start > merged[merged.length - 1][1]) {
      merged.push([start, end]); // starts a new group
    } else {
      const last = merged[merged.length - 1];
      last[1] = Math.max(last[1], end); // overlaps: stretch the group
    }
  }
  return merged;
};
