import heapq


class Solution:
    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:
        # heapq is a min-heap, so store negated distances to keep the farthest point on top.
        heap = []  # (-squared distance, x, y)
        for x, y in points:
            heapq.heappush(heap, (-(x * x + y * y), x, y))
            if len(heap) > k:
                heapq.heappop(heap)  # drop the farthest
        return [[x, y] for _, x, y in heap]
