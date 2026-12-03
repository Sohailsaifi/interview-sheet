/**
 * @param {number[]} cost
 * @return {number}
 */
var minCostClimbingStairs = function (cost) {
  // reach(i) = cheapest way to arrive at step i; the top is step cost.length
  // reach(i) = min(reach(i - 1) + cost[i - 1], reach(i - 2) + cost[i - 2])
  let twoBack = 0; // reach(0): you may start here for free
  let oneBack = 0; // reach(1): or here
  for (let i = 2; i <= cost.length; i++) {
    const here = Math.min(oneBack + cost[i - 1], twoBack + cost[i - 2]);
    twoBack = oneBack;
    oneBack = here;
  }
  return oneBack;
};
