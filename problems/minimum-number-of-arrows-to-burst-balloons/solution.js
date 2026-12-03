/**
 * @param {number[][]} points
 * @return {number}
 */
var findMinArrowShots = function (points) {
  points.sort((a, b) => a[1] - b[1]); // earliest end first (safe in JS: numbers are doubles)
  let arrows = 1;
  let arrowX = points[0][1]; // shoot at the end of the balloon that ends first
  for (let i = 1; i < points.length; i++) {
    if (points[i][0] > arrowX) { // this balloon is missed: shoot a new arrow
      arrows++;
      arrowX = points[i][1];
    }
  }
  return arrows;
};
