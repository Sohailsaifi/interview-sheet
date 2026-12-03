class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        counts = {}  # value -> how many times we have seen it
        for num in nums:
            counts[num] = counts.get(num, 0) + 1
            if counts[num] > len(nums) // 2:
                return num
        return -1  # not reached: a majority value always exists
