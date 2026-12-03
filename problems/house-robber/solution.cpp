class Solution {
public:
    int rob(vector<int>& nums) {
        // best(i) = most money from houses 0 to i
        // best(i) = max(best(i - 1), best(i - 2) + nums[i])
        int twoBack = 0, oneBack = 0; // best(i - 2) and best(i - 1)
        for (int money : nums) {
            // skip this house, or rob it on top of the best from two houses back
            int here = max(oneBack, twoBack + money);
            twoBack = oneBack;
            oneBack = here;
        }
        return oneBack;
    }
};
