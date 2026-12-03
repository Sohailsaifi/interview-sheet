from collections import deque


class Solution:
    def widthOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        if root is None:
            return 0
        best = 0
        queue = deque([(root, 0)])  # (node, position as if the tree were complete)
        while queue:
            size = len(queue)
            first = queue[0][1]  # position of the level's leftmost node
            for _ in range(size):
                node, pos = queue.popleft()
                pos -= first  # renumber so the level starts at 0 and numbers stay small
                if node.left:
                    queue.append((node.left, 2 * pos))
                if node.right:
                    queue.append((node.right, 2 * pos + 1))
            best = max(best, pos + 1)  # pos is now the last node's renumbered position
        return best
