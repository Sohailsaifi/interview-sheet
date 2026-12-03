class Solution:
    def canJump(self, nums: List[int]) -> bool:
        farthest = 0  # farthest index you can reach from the indexes seen so far
        for i, jump in enumerate(nums):
            if i > farthest:
                return False  # no earlier index reaches i, so nothing after it is reachable
            farthest = max(farthest, i + jump)
        return True
