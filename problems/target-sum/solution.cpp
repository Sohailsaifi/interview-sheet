class Solution {
public:
    int findTargetSumWays(vector<int>& nums, int target) {
        int total = 0;
        for (int x : nums) {
            total += x;
        }
        if (abs(target) > total) {
            return 0;
        }
        // ways[i][s] = ways to reach sum s with the first i numbers
        //            = ways[i - 1][s - x] + ways[i - 1][s + x] for x = nums[i - 1]
        // Sums run from -total to total, so sum s lives at index s + total; keep one row.
        vector<int> ways(2 * total + 1, 0);
        ways[total] = 1; // before any number, the sum is 0
        for (int x : nums) {
            vector<int> next(2 * total + 1, 0);
            for (int s = 0; s <= 2 * total; s++) {
                if (ways[s] != 0) {
                    next[s + x] += ways[s]; // put + in front of x
                    next[s - x] += ways[s]; // put - in front of x
                }
            }
            ways = next;
        }
        return ways[target + total];
    }
};
