class Solution {
public:
    double findMaxAverage(vector<int>& nums, int k) {
        int windowSum = 0;
        for (int i = 0; i < k; i++) {
            windowSum += nums[i];
        }
        int best = windowSum;
        for (int i = k; i < (int) nums.size(); i++) {
            windowSum += nums[i] - nums[i - k]; // one number enters, one leaves
            best = max(best, windowSum);
        }
        return (double) best / k;
    }
};
