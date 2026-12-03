class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates.sort()  # lets the loop stop early once a candidate is too big
        result = []
        current = []

        def backtrack(start: int, remaining: int) -> None:
            if remaining == 0:
                result.append(current.copy())
                return
            for i in range(start, len(candidates)):
                if candidates[i] > remaining:
                    break  # every later candidate is even bigger
                current.append(candidates[i])
                backtrack(i, remaining - candidates[i])  # i, not i + 1: it may repeat
                current.pop()

        backtrack(0, target)
        return result
