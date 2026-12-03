class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int left = 0;
        int windowSum = 0;
        int best = INT_MAX;
        for (int right = 0; right < (int) nums.size(); right++) {
            windowSum += nums[right];
            while (windowSum >= target) { // shrink while the window still works
                best = min(best, right - left + 1);
                windowSum -= nums[left];
                left++;
            }
        }
        return best == INT_MAX ? 0 : best;
    }
};
