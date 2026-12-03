class Solution {
public:
    int minCostClimbingStairs(vector<int>& cost) {
        // reach(i) = cheapest way to arrive at step i; the top is step cost.size()
        // reach(i) = min(reach(i - 1) + cost[i - 1], reach(i - 2) + cost[i - 2])
        int twoBack = 0, oneBack = 0; // reach(0) and reach(1): you may start on either for free
        for (int i = 2; i <= (int) cost.size(); i++) {
            int here = min(oneBack + cost[i - 1], twoBack + cost[i - 2]);
            twoBack = oneBack;
            oneBack = here;
        }
        return oneBack;
    }
};
