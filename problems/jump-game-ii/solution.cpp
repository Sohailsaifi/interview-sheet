class Solution {
public:
    int jump(vector<int>& nums) {
        int jumps = 0;
        int windowEnd = 0; // last index reachable with `jumps` jumps
        int farthest = 0; // farthest index reachable with one more jump
        for (int i = 0; i < (int) nums.size() - 1; i++) { // no jump is needed from the last index
            farthest = max(farthest, i + nums[i]);
            if (i == windowEnd) {
                // every index this many jumps can reach has been scanned: take one more jump
                jumps++;
                windowEnd = farthest;
            }
        }
        return jumps;
    }
};
