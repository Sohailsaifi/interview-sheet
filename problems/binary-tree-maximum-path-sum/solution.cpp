class Solution {
    int best = 0;

    // Best sum of a path that starts at node and goes down one side.
    int gain(TreeNode* node) {
        if (node == nullptr) {
            return 0;
        }
        int left = max(gain(node->left), 0); // a negative branch is better left out
        int right = max(gain(node->right), 0);
        best = max(best, node->val + left + right); // the best path that bends at node
        return node->val + max(left, right);
    }

public:
    int maxPathSum(TreeNode* root) {
        best = root->val;
        gain(root);
        return best;
    }
};
