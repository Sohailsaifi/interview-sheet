class Solution:
    def permute(self, nums: List[int]) -> List[List[int]]:
        result = []
        current = []
        used = [False] * len(nums)

        def backtrack() -> None:
            if len(current) == len(nums):
                result.append(current.copy())
                return
            for i, num in enumerate(nums):
                if used[i]:
                    continue
                used[i] = True        # choose num for the next position
                current.append(num)
                backtrack()           # fill the remaining positions
                current.pop()         # undo the choice
                used[i] = False

        backtrack()
        return result
