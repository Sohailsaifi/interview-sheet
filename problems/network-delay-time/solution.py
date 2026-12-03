import heapq


class Solution:
    def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:
        graph = [[] for _ in range(n + 1)]  # graph[u] = list of (v, w)
        for u, v, w in times:
            graph[u].append((v, w))

        dist = [float("inf")] * (n + 1)
        dist[k] = 0
        heap = [(0, k)]  # (time, node), smallest time first
        while heap:
            d, u = heapq.heappop(heap)
            if d > dist[u]:
                continue  # an old entry; u was already reached faster
            for v, w in graph[u]:
                if d + w < dist[v]:
                    dist[v] = d + w
                    heapq.heappush(heap, (dist[v], v))

        slowest = max(dist[1:])
        return slowest if slowest < float("inf") else -1
