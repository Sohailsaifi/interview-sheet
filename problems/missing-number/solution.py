class Solution:
    def missingNumber(self, nums: List[int]) -> int:
        # XOR all the indexes 0..n with all the values: every number that is present
        # shows up twice and cancels, so only the missing one is left
        result = len(nums)  # n has no index of its own, so start with it
        for i, x in enumerate(nums):
            result ^= i ^ x
        return result
