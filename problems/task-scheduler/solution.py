import heapq
from collections import Counter


class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        # Max-heap of copies left per letter (negated, because heapq is a min-heap).
        heap = [-count for count in Counter(tasks).values()]
        heapq.heapify(heap)
        time = 0
        while heap:
            leftovers = []
            ran = 0
            # One round: up to n + 1 different letters, most copies first.
            for _ in range(n + 1):
                if not heap:
                    break
                count = -heapq.heappop(heap)
                ran += 1
                if count > 1:
                    leftovers.append(count - 1)
            for count in leftovers:
                heapq.heappush(heap, -count)
            # A full round costs n + 1 slots (idle included); the last one only what ran.
            time += n + 1 if heap else ran
        return time
