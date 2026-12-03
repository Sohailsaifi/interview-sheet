class Solution {
    public boolean hasPathSum(TreeNode root, int targetSum) {
        if (root == null) {
            return false;
        }
        int remaining = targetSum - root.val;
        if (root.left == null && root.right == null) {
            return remaining == 0; // a leaf: the path ends here
        }
        return hasPathSum(root.left, remaining) || hasPathSum(root.right, remaining);
    }
}
