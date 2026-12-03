class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        best = current = nums[0]  # current = best sum of a subarray that ends here
        for x in nums[1:]:
            # a negative running sum only drags x down, so drop it and start fresh at x
            current = max(x, current + x)
            best = max(best, current)
        return best
