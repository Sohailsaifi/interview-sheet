/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  // Best profit at the end of a day, in each of three states:
  // hold = you own a share, sold = you sold today (tomorrow is a cooldown),
  // rest = you own nothing and may buy tomorrow.
  let hold = -Infinity; // before the first day you can't hold
  let sold = -Infinity; // or have sold anything
  let rest = 0;
  for (const p of prices) {
    const newHold = Math.max(hold, rest - p); // keep holding, or buy today
    const newSold = hold + p; // sell what you held
    const newRest = Math.max(rest, sold); // keep resting, or finish a cooldown
    hold = newHold;
    sold = newSold;
    rest = newRest;
  }
  return Math.max(sold, rest);
};
