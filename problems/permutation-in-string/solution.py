class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        m = len(s1)
        if m > len(s2):
            return False
        need = [0] * 26  # letter counts of s1
        window = [0] * 26  # letter counts of the current block of s2
        for i in range(m):
            need[ord(s1[i]) - ord("a")] += 1
            window[ord(s2[i]) - ord("a")] += 1
        if window == need:
            return True
        for right in range(m, len(s2)):
            window[ord(s2[right]) - ord("a")] += 1  # letter entering
            window[ord(s2[right - m]) - ord("a")] -= 1  # letter leaving
            if window == need:
                return True
        return False
