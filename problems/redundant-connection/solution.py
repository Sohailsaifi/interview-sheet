class Solution:
    def findRedundantConnection(self, edges: List[List[int]]) -> List[int]:
        n = len(edges)
        parent = list(range(n + 1))  # nodes are numbered 1 to n
        group_size = [1] * (n + 1)

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving: point to the grandparent
                x = parent[x]
            return x

        def union(x: int, y: int) -> bool:
            a, b = find(x), find(y)
            if a == b:
                return False  # already one group
            if group_size[a] < group_size[b]:
                a, b = b, a
            parent[b] = a  # hang the smaller group under the larger one
            group_size[a] += group_size[b]
            return True

        for a, b in edges:
            if not union(a, b):
                return [a, b]  # a and b were already joined: this edge closes the cycle
        return []
