import heapq
from collections import Counter


class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        counts = Counter(nums)
        heap = []  # min-heap of (count, value), at most k pairs
        for value, count in counts.items():
            heapq.heappush(heap, (count, value))
            if len(heap) > k:
                heapq.heappop(heap)  # drop the least frequent
        return [value for _, value in heap]
