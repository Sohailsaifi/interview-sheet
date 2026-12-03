class Solution {
public:
    int search(vector<int>& nums, int target) {
        int lo = 0;
        int hi = (int) nums.size() - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) {
                return mid;
            }
            if (nums[mid] < target) {
                lo = mid + 1; // the target can only be on the right
            } else {
                hi = mid - 1; // the target can only be on the left
            }
        }
        return -1;
    }
};
