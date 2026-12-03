class Solution:
    def rob(self, nums: List[int]) -> int:
        # best(i) = most money from houses 0 to i
        # best(i) = max(best(i - 1), best(i - 2) + nums[i])
        two_back, one_back = 0, 0  # best(i - 2) and best(i - 1)
        for money in nums:
            # skip this house, or rob it on top of the best from two houses back
            two_back, one_back = one_back, max(one_back, two_back + money)
        return one_back
