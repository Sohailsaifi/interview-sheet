from collections import deque


class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        dq = deque()  # indices; their values decrease from front to back
        result = []
        for i, num in enumerate(nums):
            while dq and nums[dq[-1]] <= num:
                dq.pop()  # smaller values can never be a maximum again
            dq.append(i)
            if dq[0] <= i - k:
                dq.popleft()  # the front has slid out of the window
            if i >= k - 1:
                result.append(nums[dq[0]])
        return result
