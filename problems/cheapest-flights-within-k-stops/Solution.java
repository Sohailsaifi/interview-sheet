class Solution {
    public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
        final int INF = Integer.MAX_VALUE;
        // cost[c] = cheapest price to reach city c with the flights allowed so far
        int[] cost = new int[n];
        Arrays.fill(cost, INF);
        cost[src] = 0;
        for (int round = 0; round <= k; round++) { // k stops means at most k + 1 flights
            int[] next = cost.clone(); // build only on last round's prices
            for (int[] f : flights) {
                int u = f[0], v = f[1], price = f[2];
                if (cost[u] != INF && cost[u] + price < next[v]) {
                    next[v] = cost[u] + price;
                }
            }
            cost = next;
        }
        return cost[dst] == INF ? -1 : cost[dst];
    }
}
