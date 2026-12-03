class Solution:
    def equationsPossible(self, equations: List[str]) -> bool:
        parent = list(range(26))  # one group per letter

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving: point to the grandparent
                x = parent[x]
            return x

        for eq in equations:
            if eq[1] == "=":  # "a==b": both letters must hold the same value
                parent[find(ord(eq[0]) - ord("a"))] = find(ord(eq[3]) - ord("a"))

        for eq in equations:
            if eq[1] == "!" and find(ord(eq[0]) - ord("a")) == find(ord(eq[3]) - ord("a")):
                return False  # "a!=b", but a and b were forced into one group
        return True
