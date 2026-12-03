from collections import deque


class Solution:
    def eventualSafeNodes(self, graph: List[List[int]]) -> List[int]:
        n = len(graph)
        points_here = [[] for _ in range(n)]        # v -> nodes with an edge into v
        unconfirmed = [len(nxt) for nxt in graph]   # edges not yet known to lead to safety
        for u in range(n):
            for v in graph[u]:
                points_here[v].append(u)

        queue = deque(u for u in range(n) if unconfirmed[u] == 0)  # terminal nodes are safe
        safe = [False] * n
        while queue:
            v = queue.popleft()
            safe[v] = True
            for u in points_here[v]:
                unconfirmed[u] -= 1
                if unconfirmed[u] == 0:  # every edge of u leads to a safe node
                    queue.append(u)

        return [u for u in range(n) if safe[u]]
