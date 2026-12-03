class Solution {
public:
    void sortColors(vector<int>& nums) {
        // nums[0..low-1] are 0s, nums[low..mid-1] are 1s, nums[high+1..] are 2s
        int low = 0;
        int mid = 0;
        int high = (int) nums.size() - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                swap(nums[low], nums[mid]);
                low++;
                mid++;
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                swap(nums[mid], nums[high]);
                high--; // the swapped-in value is still unchecked
            }
        }
    }
};
