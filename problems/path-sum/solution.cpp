class Solution {
public:
    bool hasPathSum(TreeNode* root, int targetSum) {
        if (root == nullptr) {
            return false;
        }
        int remaining = targetSum - root->val;
        if (root->left == nullptr && root->right == nullptr) {
            return remaining == 0; // a leaf: the path ends here
        }
        return hasPathSum(root->left, remaining) || hasPathSum(root->right, remaining);
    }
};
