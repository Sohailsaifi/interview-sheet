class Solution {
    private int[] preorder;
    private Map<Integer, Integer> where; // value -> its index in inorder
    private int nextRoot;                // preorder[nextRoot] is the root of the next subtree to build

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        this.preorder = preorder;
        where = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) {
            where.put(inorder[i], i);
        }
        nextRoot = 0;
        return build(0, inorder.length - 1);
    }

    // Builds the subtree whose values are inorder[lo..hi].
    private TreeNode build(int lo, int hi) {
        if (lo > hi) {
            return null;
        }
        TreeNode node = new TreeNode(preorder[nextRoot++]);
        int mid = where.get(node.val);
        node.left = build(lo, mid - 1); // preorder lists the whole left subtree first
        node.right = build(mid + 1, hi);
        return node;
    }
}
