class Solution {
    unordered_map<int, int> where; // value -> its index in inorder
    int nextRoot = 0;              // preorder[nextRoot] is the root of the next subtree to build

    // Builds the subtree whose values are inorder[lo..hi].
    TreeNode* build(const vector<int>& preorder, int lo, int hi) {
        if (lo > hi) {
            return nullptr;
        }
        TreeNode* node = new TreeNode(preorder[nextRoot++]);
        int mid = where[node->val];
        node->left = build(preorder, lo, mid - 1); // preorder lists the whole left subtree first
        node->right = build(preorder, mid + 1, hi);
        return node;
    }

public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        where.clear();
        for (int i = 0; i < (int) inorder.size(); i++) {
            where[inorder[i]] = i;
        }
        nextRoot = 0;
        return build(preorder, 0, (int) inorder.size() - 1);
    }
};
