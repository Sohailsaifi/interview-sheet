/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
  // best(i) = most money from houses 0 to i
  // best(i) = max(best(i - 1), best(i - 2) + nums[i])
  let twoBack = 0; // best(i - 2)
  let oneBack = 0; // best(i - 1)
  for (const money of nums) {
    // skip this house, or rob it on top of the best from two houses back
    const here = Math.max(oneBack, twoBack + money);
    twoBack = oneBack;
    oneBack = here;
  }
  return oneBack;
};
