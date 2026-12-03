class Solution:
    def checkSubarraySum(self, nums: List[int], k: int) -> bool:
        first = {0: -1}  # remainder -> first index where the prefix sum had it
        rem = 0
        for i, num in enumerate(nums):
            rem = (rem + num) % k
            if rem in first:
                if i - first[rem] >= 2:
                    return True
            else:
                first[rem] = i  # keep only the earliest index
        return False
