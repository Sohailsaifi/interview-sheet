class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> bool:
        words = set(wordDict)
        longest = max(len(w) for w in words)
        n = len(s)
        # can[i] is True when the first i characters split into dictionary words
        can = [False] * (n + 1)
        can[0] = True  # the empty prefix needs no words
        for i in range(1, n + 1):
            # the last word is s[j:i]; it can't be longer than the longest word
            for j in range(max(0, i - longest), i):
                if can[j] and s[j:i] in words:
                    can[i] = True
                    break
        return can[n]
