class Solution:
    def rob(self, nums: List[int]) -> int:
        if len(nums) == 1:
            return nums[0]
        # The first and last houses are neighbors, so at most one of them is robbed:
        # solve the street without the last house, then without the first, and keep the better.
        return max(self.rob_line(nums, 0, len(nums) - 2), self.rob_line(nums, 1, len(nums) - 1))

    def rob_line(self, nums: List[int], lo: int, hi: int) -> int:
        # House Robber on nums[lo..hi]: best(i) = max(best(i - 1), best(i - 2) + nums[i])
        two_back, one_back = 0, 0
        for i in range(lo, hi + 1):
            two_back, one_back = one_back, max(one_back, two_back + nums[i])
        return one_back
