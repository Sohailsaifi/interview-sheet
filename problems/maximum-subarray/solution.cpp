class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int best = nums[0];
        int current = nums[0]; // best sum of a subarray that ends here
        for (int i = 1; i < (int) nums.size(); i++) {
            // a negative running sum only drags nums[i] down, so drop it and start fresh
            current = max(nums[i], current + nums[i]);
            best = max(best, current);
        }
        return best;
    }
};
