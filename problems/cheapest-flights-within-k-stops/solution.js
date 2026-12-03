/**
 * @param {number} n
 * @param {number[][]} flights
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @return {number}
 */
var findCheapestPrice = function (n, flights, src, dst, k) {
  // cost[c] = cheapest price to reach city c with the flights allowed so far
  let cost = new Array(n).fill(Infinity);
  cost[src] = 0;
  for (let round = 0; round <= k; round++) { // k stops means at most k + 1 flights
    const next = cost.slice(); // build only on last round's prices
    for (const [u, v, price] of flights) {
      if (cost[u] !== Infinity && cost[u] + price < next[v]) {
        next[v] = cost[u] + price;
      }
    }
    cost = next;
  }
  return cost[dst] === Infinity ? -1 : cost[dst];
};
