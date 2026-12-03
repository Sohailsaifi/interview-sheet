class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        int n = nums.size();
        // length[i] = longest strictly increasing subsequence that ends at nums[i]
        // length[i] = 1 + max(length[j]) over every j < i with nums[j] < nums[i]
        vector<int> length(n, 1);
        int best = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i] && length[j] + 1 > length[i]) {
                    length[i] = length[j] + 1;
                }
            }
            best = max(best, length[i]);
        }
        return best;
    }
};
