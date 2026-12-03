/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let minPrice = prices[0]; // cheapest day so far: the left edge of the window
  let best = 0;
  for (const price of prices) {
    best = Math.max(best, price - minPrice); // sell today
    minPrice = Math.min(minPrice, price);
  }
  return best;
};
