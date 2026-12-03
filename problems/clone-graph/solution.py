class Solution:
    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:
        copies = {}  # original node -> its copy

        def clone(original: 'Node') -> 'Node':
            if original in copies:
                return copies[original]
            copy = Node(original.val)
            copies[original] = copy  # save it before the neighbors, so a cycle stops here
            for neighbor in original.neighbors:
                copy.neighbors.append(clone(neighbor))
            return copy

        return clone(node) if node else None
