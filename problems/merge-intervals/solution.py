class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        merged = []
        for start, end in sorted(intervals, key=lambda iv: iv[0]):
            if not merged or start > merged[-1][1]:
                merged.append([start, end])  # starts a new group
            else:
                merged[-1][1] = max(merged[-1][1], end)  # overlaps: stretch the group
        return merged
