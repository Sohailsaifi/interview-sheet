class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        # hi and lo: largest and smallest product of a subarray ending at the current number
        hi = lo = best = nums[0]
        for x in nums[1:]:
            # start fresh at x, or extend the best or the worst run;
            # a negative x turns the smallest product into the largest
            candidates = (x, hi * x, lo * x)
            hi, lo = max(candidates), min(candidates)
            best = max(best, hi)
        return best
