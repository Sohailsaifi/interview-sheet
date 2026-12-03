class Solution:
    def findTargetSumWays(self, nums: List[int], target: int) -> int:
        total = sum(nums)
        if abs(target) > total:
            return 0
        # ways[i][s] = ways to reach sum s with the first i numbers
        #            = ways[i - 1][s - x] + ways[i - 1][s + x] for x = nums[i - 1]
        # Sums run from -total to total, so sum s lives at index s + total; keep one row.
        ways = [0] * (2 * total + 1)
        ways[total] = 1  # before any number, the sum is 0
        for x in nums:
            nxt = [0] * (2 * total + 1)
            for s in range(2 * total + 1):
                if ways[s]:
                    nxt[s + x] += ways[s]  # put + in front of x
                    nxt[s - x] += ways[s]  # put - in front of x
            ways = nxt
        return ways[target + total]
