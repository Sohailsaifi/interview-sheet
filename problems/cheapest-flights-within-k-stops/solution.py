class Solution:
    def findCheapestPrice(self, n: int, flights: List[List[int]], src: int, dst: int, k: int) -> int:
        INF = float("inf")
        # cost[c] = cheapest price to reach city c with the flights allowed so far
        cost = [INF] * n
        cost[src] = 0
        for _ in range(k + 1):  # k stops means at most k + 1 flights
            next_cost = cost[:]  # build only on last round's prices
            for u, v, price in flights:
                if cost[u] != INF and cost[u] + price < next_cost[v]:
                    next_cost[v] = cost[u] + price
            cost = next_cost
        return -1 if cost[dst] == INF else cost[dst]
