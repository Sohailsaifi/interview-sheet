class Solution {
    int best = 0;

    int height(TreeNode* node) {
        if (node == nullptr) {
            return 0;
        }
        int left = height(node->left);
        int right = height(node->right);
        best = max(best, left + right); // longest path that bends at this node
        return 1 + max(left, right);
    }

public:
    int diameterOfBinaryTree(TreeNode* root) {
        best = 0;
        height(root);
        return best;
    }
};
