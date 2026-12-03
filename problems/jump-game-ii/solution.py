class Solution:
    def jump(self, nums: List[int]) -> int:
        jumps = 0
        window_end = 0  # last index reachable with `jumps` jumps
        farthest = 0  # farthest index reachable with one more jump
        for i in range(len(nums) - 1):  # no jump is needed from the last index
            farthest = max(farthest, i + nums[i])
            if i == window_end:
                # every index this many jumps can reach has been scanned: take one more jump
                jumps += 1
                window_end = farthest
        return jumps
