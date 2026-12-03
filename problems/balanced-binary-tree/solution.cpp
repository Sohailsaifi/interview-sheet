class Solution {
    // The subtree's height, or -1 if it is not balanced.
    int height(TreeNode* node) {
        if (node == nullptr) {
            return 0;
        }
        int left = height(node->left);
        if (left == -1) {
            return -1;
        }
        int right = height(node->right);
        if (right == -1) {
            return -1;
        }
        if (abs(left - right) > 1) {
            return -1;
        }
        return 1 + max(left, right);
    }

public:
    bool isBalanced(TreeNode* root) {
        return height(root) != -1;
    }
};
