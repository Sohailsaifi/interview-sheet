class TrieNode:
    def __init__(self):
        self.children = {}  # letter -> TrieNode
        self.is_word = False  # True when a word ends at this node


class Trie:

    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_word = True

    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and node.is_word

    def startsWith(self, prefix: str) -> bool:
        return self._walk(prefix) is not None

    def _walk(self, text: str) -> Optional[TrieNode]:
        # Follow text letter by letter; None means the path breaks off.
        node = self.root
        for ch in text:
            node = node.children.get(ch)
            if node is None:
                return None
        return node
