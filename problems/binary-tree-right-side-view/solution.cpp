class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        vector<int> view;
        if (root == nullptr) {
            return view;
        }
        queue<TreeNode*> q;
        q.push(root);
        while (!q.empty()) {
            int size = q.size();
            for (int i = 0; i < size; i++) {
                TreeNode* node = q.front();
                q.pop();
                if (i == size - 1) { // last node of the level: visible from the right
                    view.push_back(node->val);
                }
                if (node->left != nullptr) {
                    q.push(node->left);
                }
                if (node->right != nullptr) {
                    q.push(node->right);
                }
            }
        }
        return view;
    }
};
