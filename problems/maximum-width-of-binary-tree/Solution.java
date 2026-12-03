class Solution {
    public int widthOfBinaryTree(TreeNode root) {
        if (root == null) {
            return 0;
        }
        // Two queues moved in step: each node and its position as if the tree were complete.
        Deque<TreeNode> nodes = new ArrayDeque<>();
        Deque<Long> positions = new ArrayDeque<>();
        nodes.offer(root);
        positions.offer(0L);
        long best = 0;
        while (!nodes.isEmpty()) {
            int size = nodes.size();
            long first = positions.peek(); // position of the level's leftmost node
            long pos = 0;
            for (int i = 0; i < size; i++) {
                TreeNode node = nodes.poll();
                pos = positions.poll() - first; // renumber so the level starts at 0
                if (node.left != null) {
                    nodes.offer(node.left);
                    positions.offer(2 * pos);
                }
                if (node.right != null) {
                    nodes.offer(node.right);
                    positions.offer(2 * pos + 1);
                }
            }
            best = Math.max(best, pos + 1); // pos is now the last node's renumbered position
        }
        return (int) best;
    }
}
