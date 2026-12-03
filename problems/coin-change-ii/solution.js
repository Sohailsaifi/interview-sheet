/**
 * @param {number} amount
 * @param {number[]} coins
 * @return {number}
 */
var change = function (amount, coins) {
  // ways[i][a] = ways to make a with the first i coins
  //            = ways[i - 1][a] (no more of coin i) + ways[i][a - coin] (one more coin i)
  // One row is enough; looping over coins outside counts each combination once.
  const ways = new Array(amount + 1).fill(0);
  ways[0] = 1; // one way to make 0: take nothing
  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      ways[a] += ways[a - coin];
    }
  }
  return ways[amount];
};
