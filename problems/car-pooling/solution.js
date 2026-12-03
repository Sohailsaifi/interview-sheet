/**
 * @param {number[][]} trips
 * @param {number} capacity
 * @return {boolean}
 */
var carPooling = function (trips, capacity) {
  const events = []; // [location, change in passengers]
  for (const [passengers, start, end] of trips) {
    events.push([start, passengers]);
    events.push([end, -passengers]);
  }
  // By location; at the same location, drop-offs (negative changes) first.
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let inside = 0;
  for (const [, change] of events) {
    inside += change;
    if (inside > capacity) {
      return false;
    }
  }
  return true;
};
