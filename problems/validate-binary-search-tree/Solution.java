class Solution {
    public boolean isValidBST(TreeNode root) {
        // long bounds stay outside the int range, so INT_MIN and INT_MAX values still pass
        return valid(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    // Every value in this subtree must be strictly between low and high.
    private boolean valid(TreeNode node, long low, long high) {
        if (node == null) {
            return true;
        }
        if (node.val <= low || node.val >= high) {
            return false;
        }
        return valid(node.left, low, node.val) && valid(node.right, node.val, high);
    }
}
