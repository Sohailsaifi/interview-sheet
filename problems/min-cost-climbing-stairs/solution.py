class Solution:
    def minCostClimbingStairs(self, cost: List[int]) -> int:
        # reach(i) = cheapest way to arrive at step i; the top is step len(cost)
        # reach(i) = min(reach(i - 1) + cost[i - 1], reach(i - 2) + cost[i - 2])
        two_back, one_back = 0, 0  # reach(0) and reach(1): you may start on either for free
        for i in range(2, len(cost) + 1):
            here = min(one_back + cost[i - 1], two_back + cost[i - 2])
            two_back, one_back = one_back, here
        return one_back
