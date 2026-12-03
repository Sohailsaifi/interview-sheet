class Solution:
    def twoSum(self, numbers: List[int], target: int) -> List[int]:
        left, right = 0, len(numbers) - 1
        while left < right:
            total = numbers[left] + numbers[right]
            if total == target:
                return [left + 1, right + 1]  # positions count from 1
            if total < target:
                left += 1  # need a bigger sum
            else:
                right -= 1  # need a smaller sum
        return []
