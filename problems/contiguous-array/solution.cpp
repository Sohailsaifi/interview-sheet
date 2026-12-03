class Solution {
public:
    int findMaxLength(vector<int>& nums) {
        unordered_map<int, int> first; // balance -> first index where it appeared
        first[0] = -1; // the empty prefix
        int balance = 0; // (number of 1s) - (number of 0s) so far
        int best = 0;
        for (int i = 0; i < (int) nums.size(); i++) {
            balance += nums[i] == 1 ? 1 : -1;
            auto it = first.find(balance);
            if (it == first.end()) {
                first[balance] = i;
            } else {
                best = max(best, i - it->second);
            }
        }
        return best;
    }
};
