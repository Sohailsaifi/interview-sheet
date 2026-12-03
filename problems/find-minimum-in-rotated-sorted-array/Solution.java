class Solution {
    public int findMin(int[] nums) {
        int lo = 0;
        int hi = nums.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] > nums[hi]) {
                lo = mid + 1; // the break, and the minimum, are to the right
            } else {
                hi = mid; // the minimum is at mid or to its left
            }
        }
        return nums[lo];
    }
}
