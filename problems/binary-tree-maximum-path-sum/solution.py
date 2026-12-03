class Solution:
    def maxPathSum(self, root: Optional[TreeNode]) -> int:
        best = root.val

        def gain(node: Optional[TreeNode]) -> int:
            # Best sum of a path that starts at node and goes down one side.
            nonlocal best
            if node is None:
                return 0
            left = max(gain(node.left), 0)   # a negative branch is better left out
            right = max(gain(node.right), 0)
            best = max(best, node.val + left + right)  # the best path that bends at node
            return node.val + max(left, right)

        gain(root)
        return best
