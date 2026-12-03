class Solution {
    // Every value in this subtree must be strictly between low and high.
    bool valid(TreeNode* node, long long low, long long high) {
        if (node == nullptr) {
            return true;
        }
        if (node->val <= low || node->val >= high) {
            return false;
        }
        return valid(node->left, low, node->val) && valid(node->right, node->val, high);
    }

public:
    bool isValidBST(TreeNode* root) {
        // long long bounds stay outside the int range, so INT_MIN and INT_MAX values still pass
        return valid(root, LLONG_MIN, LLONG_MAX);
    }
};
