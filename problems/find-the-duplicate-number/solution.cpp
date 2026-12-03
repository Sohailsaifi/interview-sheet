class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        // Index i links to index nums[i]; the duplicate is where the cycle starts.
        int slow = 0;
        int fast = 0;
        do {
            slow = nums[slow];       // one link
            fast = nums[nums[fast]]; // two links
        } while (slow != fast);

        int finder = 0;
        while (finder != slow) {
            finder = nums[finder];
            slow = nums[slow];
        }
        return finder;
    }
};
