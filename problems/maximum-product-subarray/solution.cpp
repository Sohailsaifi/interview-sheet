class Solution {
public:
    int maxProduct(vector<int>& nums) {
        // hi and lo: largest and smallest product of a subarray ending at the current number
        int hi = nums[0], lo = nums[0], best = nums[0];
        for (int i = 1; i < (int) nums.size(); i++) {
            int x = nums[i];
            // start fresh at x, or extend the best or the worst run;
            // a negative x turns the smallest product into the largest
            int withHi = hi * x, withLo = lo * x;
            hi = max({x, withHi, withLo});
            lo = min({x, withHi, withLo});
            best = max(best, hi);
        }
        return best;
    }
};
