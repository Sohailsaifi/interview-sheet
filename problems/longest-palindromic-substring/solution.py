class Solution:
    def longestPalindrome(self, s: str) -> str:
        n = len(s)
        best_start, best_len = 0, 1
        for center in range(n):
            # odd lengths sit on one letter, even lengths between two letters
            for lo, hi in ((center, center), (center, center + 1)):
                # s[lo..hi] is a palindrome when s[lo] == s[hi] and s[lo + 1..hi - 1] is one
                while lo >= 0 and hi < n and s[lo] == s[hi]:
                    lo -= 1
                    hi += 1
                # the loop stopped one step past each end
                if hi - lo - 1 > best_len:
                    best_start, best_len = lo + 1, hi - lo - 1
        return s[best_start:best_start + best_len]
