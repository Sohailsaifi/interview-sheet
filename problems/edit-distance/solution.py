class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        # dist[i][j] = fewest edits to turn the first i letters of word1 into the first j of word2
        dist = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m + 1):
            dist[i][0] = i  # delete all i letters
        for j in range(n + 1):
            dist[0][j] = j  # insert all j letters
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if word1[i - 1] == word2[j - 1]:
                    dist[i][j] = dist[i - 1][j - 1]  # last letters match: no edit needed
                else:
                    dist[i][j] = 1 + min(
                        dist[i - 1][j],  # delete word1[i - 1]
                        dist[i][j - 1],  # insert word2[j - 1]
                        dist[i - 1][j - 1],  # replace word1[i - 1] with word2[j - 1]
                    )
        return dist[m][n]
