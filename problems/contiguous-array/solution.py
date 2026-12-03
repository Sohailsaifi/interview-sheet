class Solution:
    def findMaxLength(self, nums: List[int]) -> int:
        first = {0: -1}  # balance -> first index where it appeared
        balance = 0  # (number of 1s) - (number of 0s) so far
        best = 0
        for i, num in enumerate(nums):
            balance += 1 if num == 1 else -1
            if balance in first:
                best = max(best, i - first[balance])
            else:
                first[balance] = i
        return best
