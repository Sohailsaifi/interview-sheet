class Solution {
    // A balanced BST holding nums[lo..hi].
    TreeNode* build(const vector<int>& nums, int lo, int hi) {
        if (lo > hi) {
            return nullptr;
        }
        int mid = (lo + hi) / 2; // the two halves differ in size by at most 1
        TreeNode* node = new TreeNode(nums[mid]);
        node->left = build(nums, lo, mid - 1);
        node->right = build(nums, mid + 1, hi);
        return node;
    }

public:
    TreeNode* sortedArrayToBST(vector<int>& nums) {
        return build(nums, 0, (int) nums.size() - 1);
    }
};
