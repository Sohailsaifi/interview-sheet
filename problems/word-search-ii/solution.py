class TrieNode:
    def __init__(self):
        self.children = {}  # letter -> TrieNode
        self.word = None  # the full word that ends at this node, if any


class Solution:
    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:
        root = TrieNode()
        for w in words:
            node = root
            for ch in w:
                if ch not in node.children:
                    node.children[ch] = TrieNode()
                node = node.children[ch]
            node.word = w

        rows, cols = len(board), len(board[0])
        found = []

        def dfs(r: int, c: int, parent: TrieNode) -> None:
            if r < 0 or r >= rows or c < 0 or c >= cols:
                return
            ch = board[r][c]
            node = parent.children.get(ch)  # None for a used cell or a dead-end letter
            if node is None:
                return
            if node.word is not None:
                found.append(node.word)
                node.word = None  # report each word only once
            board[r][c] = "#"  # mark the cell as used on this path
            dfs(r + 1, c, node)
            dfs(r - 1, c, node)
            dfs(r, c + 1, node)
            dfs(r, c - 1, node)
            board[r][c] = ch  # free the cell again when backtracking
            if not node.children and node.word is None:
                del parent.children[ch]  # prune: nothing is left to find below this node

        for r in range(rows):
            for c in range(cols):
                dfs(r, c, root)
        return found
