class Solution {
public:
    int kthSmallest(TreeNode* root, int k) {
        stack<TreeNode*> path;
        TreeNode* node = root;
        while (true) {
            while (node != nullptr) { // go as far left as possible
                path.push(node);
                node = node->left;
            }
            node = path.top(); // the next smallest value
            path.pop();
            k--;
            if (k == 0) {
                return node->val;
            }
            node = node->right;
        }
    }
};
