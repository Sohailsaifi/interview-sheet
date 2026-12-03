class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int total = 0;
        for (int x : nums) {
            total += x;
        }
        if (total % 2 == 1) {
            return false;
        }
        int target = total / 2;
        // can[s] is true when some of the numbers seen so far add up to s
        vector<bool> can(target + 1, false);
        can[0] = true;
        for (int x : nums) {
            // go downwards so each number is used at most once
            for (int s = target; s >= x; s--) {
                if (can[s - x]) {
                    can[s] = true;
                }
            }
        }
        return can[target];
    }
};
