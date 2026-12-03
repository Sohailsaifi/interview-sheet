class Solution:
    def findMin(self, nums: List[int]) -> int:
        lo, hi = 0, len(nums) - 1
        while lo < hi:
            mid = lo + (hi - lo) // 2
            if nums[mid] > nums[hi]:
                lo = mid + 1  # the break, and the minimum, are to the right
            else:
                hi = mid  # the minimum is at mid or to its left
        return nums[lo]
