class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        counts = [0] * 26  # letter counts inside the window
        left = 0
        max_count = 0  # highest count of one letter seen in a window so far
        best = 0
        for right in range(len(s)):
            letter = ord(s[right]) - ord("A")
            counts[letter] += 1
            max_count = max(max_count, counts[letter])
            if (right - left + 1) - max_count > k:
                # too many changes needed: slide the window one step
                counts[ord(s[left]) - ord("A")] -= 1
                left += 1
            best = max(best, right - left + 1)
        return best
