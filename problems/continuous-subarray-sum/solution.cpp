class Solution {
public:
    bool checkSubarraySum(vector<int>& nums, int k) {
        unordered_map<int, int> first; // remainder -> first index where the prefix sum had it
        first[0] = -1; // the empty prefix
        int rem = 0;
        for (int i = 0; i < (int) nums.size(); i++) {
            rem = (rem + nums[i]) % k;
            auto it = first.find(rem);
            if (it == first.end()) {
                first[rem] = i; // keep only the earliest index
            } else if (i - it->second >= 2) {
                return true;
            }
        }
        return false;
    }
};
