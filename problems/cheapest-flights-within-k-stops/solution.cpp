class Solution {
public:
    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
        const int INF = INT_MAX;
        // cost[c] = cheapest price to reach city c with the flights allowed so far
        vector<int> cost(n, INF);
        cost[src] = 0;
        for (int round = 0; round <= k; round++) { // k stops means at most k + 1 flights
            vector<int> next = cost; // build only on last round's prices
            for (auto& f : flights) {
                int u = f[0], v = f[1], price = f[2];
                if (cost[u] != INF && cost[u] + price < next[v]) {
                    next[v] = cost[u] + price;
                }
            }
            cost = next;
        }
        return cost[dst] == INF ? -1 : cost[dst];
    }
};
