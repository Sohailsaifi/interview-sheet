class Solution {
public:
    int widthOfBinaryTree(TreeNode* root) {
        if (root == nullptr) {
            return 0;
        }
        queue<pair<TreeNode*, long long>> q; // (node, position as if the tree were complete)
        q.push({root, 0});
        long long best = 0;
        while (!q.empty()) {
            int size = q.size();
            long long first = q.front().second; // position of the level's leftmost node
            long long pos = 0;
            for (int i = 0; i < size; i++) {
                TreeNode* node = q.front().first;
                pos = q.front().second - first; // renumber so the level starts at 0
                q.pop();
                if (node->left != nullptr) {
                    q.push({node->left, 2 * pos});
                }
                if (node->right != nullptr) {
                    q.push({node->right, 2 * pos + 1});
                }
            }
            best = max(best, pos + 1); // pos is now the last node's renumbered position
        }
        return (int) best;
    }
};
