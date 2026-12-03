from collections import Counter


class Solution:
    def minWindow(self, s: str, t: str) -> str:
        need = Counter(t)  # how many more of each character the window needs
        missing = len(t)  # required characters not yet covered
        left = 0
        best_start, best_len = 0, float("inf")
        for right, ch in enumerate(s):
            if need[ch] > 0:
                missing -= 1
            need[ch] -= 1
            while missing == 0:  # the window covers t: try to shrink it
                if right - left + 1 < best_len:
                    best_start, best_len = left, right - left + 1
                need[s[left]] += 1
                if need[s[left]] > 0:
                    missing += 1  # we just gave away a required character
                left += 1
        return "" if best_len == float("inf") else s[best_start:best_start + best_len]
