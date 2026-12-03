class Solution:
    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:
        result = []
        start, end = newInterval
        i, n = 0, len(intervals)

        # 1. Intervals that end before the new one starts.
        while i < n and intervals[i][1] < start:
            result.append(intervals[i])
            i += 1

        # 2. Intervals that overlap (or touch) the new one: fold them in.
        while i < n and intervals[i][0] <= end:
            start = min(start, intervals[i][0])
            end = max(end, intervals[i][1])
            i += 1
        result.append([start, end])

        # 3. Intervals that start after it ends.
        result.extend(intervals[i:])
        return result
