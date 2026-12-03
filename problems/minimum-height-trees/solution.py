class Solution:
    def findMinHeightTrees(self, n: int, edges: List[List[int]]) -> List[int]:
        if n == 1:
            return [0]
        neighbors = [[] for _ in range(n)]
        degree = [0] * n
        for a, b in edges:
            neighbors[a].append(b)
            neighbors[b].append(a)
            degree[a] += 1
            degree[b] += 1

        leaves = [v for v in range(n) if degree[v] == 1]
        remaining = n
        while remaining > 2:
            remaining -= len(leaves)  # peel off the whole layer at once
            next_leaves = []
            for leaf in leaves:
                for nb in neighbors[leaf]:
                    degree[nb] -= 1
                    if degree[nb] == 1:  # nb just became a leaf
                        next_leaves.append(nb)
            leaves = next_leaves
        return leaves
