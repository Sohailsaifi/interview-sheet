/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function (coins, amount) {
  const inf = amount + 1; // more coins than any real answer needs
  // fewest[a] = fewest coins that add up to a
  // fewest[a] = 1 + min(fewest[a - c]) over every coin c <= a
  const fewest = new Array(amount + 1).fill(inf);
  fewest[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a && fewest[a - c] + 1 < fewest[a]) {
        fewest[a] = fewest[a - c] + 1;
      }
    }
  }
  return fewest[amount] === inf ? -1 : fewest[amount];
};
