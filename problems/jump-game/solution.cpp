class Solution {
public:
    bool canJump(vector<int>& nums) {
        int farthest = 0; // farthest index you can reach from the indexes seen so far
        for (int i = 0; i < (int) nums.size(); i++) {
            if (i > farthest) {
                return false; // no earlier index reaches i, so nothing after it is reachable
            }
            farthest = max(farthest, i + nums[i]);
        }
        return true;
    }
};
