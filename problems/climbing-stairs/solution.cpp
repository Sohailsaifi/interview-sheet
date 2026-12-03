class Solution {
public:
    int climbStairs(int n) {
        // ways(i) = ways(i - 1) + ways(i - 2), and only the last two values are needed
        int twoBack = 1, oneBack = 1; // ways(0) and ways(1)
        for (int i = 2; i <= n; i++) {
            int ways = oneBack + twoBack;
            twoBack = oneBack;
            oneBack = ways;
        }
        return oneBack;
    }
};
