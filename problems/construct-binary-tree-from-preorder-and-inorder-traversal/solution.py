class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        where = {value: i for i, value in enumerate(inorder)}  # value -> its index in inorder
        next_root = 0  # preorder[next_root] is the root of the next subtree to build

        def build(lo: int, hi: int) -> Optional[TreeNode]:
            # Builds the subtree whose values are inorder[lo..hi].
            nonlocal next_root
            if lo > hi:
                return None
            node = TreeNode(preorder[next_root])
            next_root += 1
            mid = where[node.val]
            node.left = build(lo, mid - 1)  # preorder lists the whole left subtree first
            node.right = build(mid + 1, hi)
            return node

        return build(0, len(inorder) - 1)
