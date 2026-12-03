class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        def hours_needed(k: int) -> int:
            return sum((pile + k - 1) // k for pile in piles)  # ceil(pile / k) each

        lo, hi = 1, max(piles)  # speed max(piles) always works
        while lo < hi:
            mid = lo + (hi - lo) // 2
            if hours_needed(mid) <= h:
                hi = mid  # fast enough: try slower speeds
            else:
                lo = mid + 1  # too slow
        return lo
