import heapq


class MedianFinder:

    def __init__(self):
        self.low = []   # smaller half as a max-heap (values are negated)
        self.high = []  # larger half as a min-heap

    def addNum(self, num: int) -> None:
        # Pass the number through low, so everything in low stays <= everything in high.
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        # Keep low the same size as high, or one larger.
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def findMedian(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2
