from collections import deque


class Solution:
    def minDepth(self, root: Optional[TreeNode]) -> int:
        if root is None:
            return 0
        queue = deque([root])
        depth = 1
        while queue:
            for _ in range(len(queue)):  # one level
                node = queue.popleft()
                if node.left is None and node.right is None:
                    return depth  # the first leaf is the shallowest one
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            depth += 1
        return depth
