/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function (nums1, nums2) {
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1); // binary search the shorter array
  }
  const m = nums1.length;
  const n = nums2.length;
  const half = Math.floor((m + n + 1) / 2); // size of the left part
  let lo = 0;
  let hi = m;
  while (lo <= hi) {
    const i = lo + Math.floor((hi - lo) / 2); // numbers taken from nums1
    const j = half - i; // numbers taken from nums2
    const left1 = i > 0 ? nums1[i - 1] : -Infinity;
    const right1 = i < m ? nums1[i] : Infinity;
    const left2 = j > 0 ? nums2[j - 1] : -Infinity;
    const right2 = j < n ? nums2[j] : Infinity;
    if (left1 > right2) {
      hi = i - 1; // took too many from nums1
    } else if (left2 > right1) {
      lo = i + 1; // took too few from nums1
    } else if ((m + n) % 2 === 1) {
      return Math.max(left1, left2);
    } else {
      return (Math.max(left1, left2) + Math.min(right1, right2)) / 2;
    }
  }
  return 0; // not reached when both arrays are sorted
};
