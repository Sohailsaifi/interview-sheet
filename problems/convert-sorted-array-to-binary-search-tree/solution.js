/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
var sortedArrayToBST = function (nums) {
  // A balanced BST holding nums[lo..hi].
  const build = (lo, hi) => {
    if (lo > hi) {
      return null;
    }
    const mid = Math.floor((lo + hi) / 2); // the two halves differ in size by at most 1
    return new TreeNode(nums[mid], build(lo, mid - 1), build(mid + 1, hi));
  };

  return build(0, nums.length - 1);
};
