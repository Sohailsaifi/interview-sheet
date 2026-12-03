class Solution:
    def sortedArrayToBST(self, nums: List[int]) -> Optional[TreeNode]:
        def build(lo: int, hi: int) -> Optional[TreeNode]:
            # A balanced BST holding nums[lo..hi].
            if lo > hi:
                return None
            mid = (lo + hi) // 2  # the two halves differ in size by at most 1
            return TreeNode(nums[mid], build(lo, mid - 1), build(mid + 1, hi))

        return build(0, len(nums) - 1)
