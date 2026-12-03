class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1); // binary search the shorter array
        }
        int m = nums1.length;
        int n = nums2.length;
        int half = (m + n + 1) / 2; // size of the left part
        int lo = 0;
        int hi = m;
        while (lo <= hi) {
            int i = lo + (hi - lo) / 2; // numbers taken from nums1
            int j = half - i; // numbers taken from nums2
            int left1 = i > 0 ? nums1[i - 1] : Integer.MIN_VALUE;
            int right1 = i < m ? nums1[i] : Integer.MAX_VALUE;
            int left2 = j > 0 ? nums2[j - 1] : Integer.MIN_VALUE;
            int right2 = j < n ? nums2[j] : Integer.MAX_VALUE;
            if (left1 > right2) {
                hi = i - 1; // took too many from nums1
            } else if (left2 > right1) {
                lo = i + 1; // took too few from nums1
            } else if ((m + n) % 2 == 1) {
                return Math.max(left1, left2);
            } else {
                return (Math.max(left1, left2) + Math.min(right1, right2)) / 2.0;
            }
        }
        return 0.0; // not reached when both arrays are sorted
    }
}
