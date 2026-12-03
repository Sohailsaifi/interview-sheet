class Solution:
    def shipWithinDays(self, weights: List[int], days: int) -> int:
        def days_needed(capacity: int) -> int:
            used, load = 1, 0
            for w in weights:
                if load + w > capacity:  # doesn't fit: this package starts a new day
                    used += 1
                    load = 0
                load += w
            return used

        lo, hi = max(weights), sum(weights)  # from the heaviest package to everything in one day
        while lo < hi:
            mid = lo + (hi - lo) // 2
            if days_needed(mid) <= days:
                hi = mid  # big enough: try smaller
            else:
                lo = mid + 1  # too small
        return lo
