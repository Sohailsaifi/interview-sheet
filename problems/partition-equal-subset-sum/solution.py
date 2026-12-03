class Solution:
    def canPartition(self, nums: List[int]) -> bool:
        total = sum(nums)
        if total % 2 == 1:
            return False
        target = total // 2
        # can[s] is True when some of the numbers seen so far add up to s
        can = [False] * (target + 1)
        can[0] = True
        for x in nums:
            # go downwards so each number is used at most once
            for s in range(target, x - 1, -1):
                if can[s - x]:
                    can[s] = True
        return can[target]
