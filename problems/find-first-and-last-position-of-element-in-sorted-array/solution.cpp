class Solution {
    // First index whose value is at least x, or nums.size() if there is none.
    int lowerBound(vector<int>& nums, int x) {
        int lo = 0;
        int hi = nums.size();
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < x) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return lo;
    }

public:
    vector<int> searchRange(vector<int>& nums, int target) {
        int first = lowerBound(nums, target);
        if (first == (int) nums.size() || nums[first] != target) {
            return {-1, -1};
        }
        int last = lowerBound(nums, target + 1) - 1;
        return {first, last};
    }
};
