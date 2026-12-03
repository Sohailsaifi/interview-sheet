class Solution:
    def countSubstrings(self, s: str) -> int:
        n = len(s)
        count = 0
        for center in range(n):
            # odd lengths sit on one letter, even lengths between two letters
            for lo, hi in ((center, center), (center, center + 1)):
                # s[lo..hi] is a palindrome when s[lo] == s[hi] and s[lo + 1..hi - 1] is one,
                # so every successful step outward finds one more palindrome
                while lo >= 0 and hi < n and s[lo] == s[hi]:
                    count += 1
                    lo -= 1
                    hi += 1
        return count
