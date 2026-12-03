class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        result = 0
        for x in nums:
            result ^= x  # x ^ x = 0, so every pair cancels out
        return result
