class Solution:
    def subsets(self, nums: List[int]) -> List[List[int]]:
        result = []
        current = []

        def backtrack(start: int) -> None:
            result.append(current.copy())  # every partial subset is an answer
            for i in range(start, len(nums)):
                current.append(nums[i])    # choose nums[i]
                backtrack(i + 1)           # explore with later numbers only
                current.pop()              # undo the choice

        backtrack(0)
        return result
