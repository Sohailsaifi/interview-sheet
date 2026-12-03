class Solution:
    def findCircleNum(self, isConnected: List[List[int]]) -> int:
        n = len(isConnected)
        parent = list(range(n))  # every city starts as its own group
        group_size = [1] * n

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

        provinces = n
        for i in range(n):
            for j in range(i + 1, n):
                if isConnected[i][j] == 1 and union(i, j):
                    provinces -= 1  # two provinces became one
        return provinces
