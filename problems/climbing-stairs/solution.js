/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n) {
  // ways(i) = ways(i - 1) + ways(i - 2), and only the last two values are needed
  let twoBack = 1; // ways(0)
  let oneBack = 1; // ways(1)
  for (let i = 2; i <= n; i++) {
    const ways = oneBack + twoBack;
    twoBack = oneBack;
    oneBack = ways;
  }
  return oneBack;
};
