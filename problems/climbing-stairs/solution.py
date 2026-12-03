class Solution:
    def climbStairs(self, n: int) -> int:
        # ways(i) = ways(i - 1) + ways(i - 2), and only the last two values are needed
        two_back, one_back = 1, 1  # ways(0) and ways(1)
        for _ in range(2, n + 1):
            two_back, one_back = one_back, one_back + two_back
        return one_back
