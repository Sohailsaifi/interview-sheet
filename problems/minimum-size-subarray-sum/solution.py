class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        left = 0
        window_sum = 0
        best = float("inf")
        for right, num in enumerate(nums):
            window_sum += num
            while window_sum >= target:  # shrink while the window still works
                best = min(best, right - left + 1)
                window_sum -= nums[left]
                left += 1
        return 0 if best == float("inf") else best
