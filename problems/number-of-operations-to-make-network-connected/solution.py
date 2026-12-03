class Solution:
    def makeConnected(self, n: int, connections: List[List[int]]) -> int:
        if len(connections) < n - 1:
            return -1  # not enough cables to connect n computers
        parent = list(range(n))
        group_size = [1] * n

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving: point to the grandparent
                x = parent[x]
            return x

        def union(x: int, y: int) -> bool:
            a, b = find(x), find(y)
            if a == b:
                return False  # already one group: this cable is spare
            if group_size[a] < group_size[b]:
                a, b = b, a
            parent[b] = a  # hang the smaller group under the larger one
            group_size[a] += group_size[b]
            return True

        groups = n
        for a, b in connections:
            if union(a, b):
                groups -= 1
        return groups - 1  # one move joins two groups
