class Solution:
    def numDecodings(self, s: str) -> int:
        n = len(s)
        # ways[i] = ways to decode the first i characters; the empty prefix has 1 way
        ways = [0] * (n + 1)
        ways[0] = 1
        for i in range(1, n + 1):
            if s[i - 1] != "0":  # the last character alone is a letter from 1 to 9
                ways[i] += ways[i - 1]
            if i >= 2 and 10 <= int(s[i - 2:i]) <= 26:  # the last two characters form 10 to 26
                ways[i] += ways[i - 2]
        return ways[n]
