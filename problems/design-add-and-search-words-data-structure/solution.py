class TrieNode:
    def __init__(self):
        self.children = {}  # letter -> TrieNode
        self.is_word = False  # True when a word ends at this node


class WordDictionary:

    def __init__(self):
        self.root = TrieNode()

    def addWord(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_word = True

    def search(self, word: str) -> bool:
        return self._match(self.root, word, 0)

    def _match(self, node: TrieNode, word: str, i: int) -> bool:
        # Can word[i:] be spelled from this node down to the end of a word?
        if i == len(word):
            return node.is_word
        ch = word[i]
        if ch == ".":
            # a dot can be any letter, so try every child
            return any(self._match(child, word, i + 1) for child in node.children.values())
        child = node.children.get(ch)
        return child is not None and self._match(child, word, i + 1)
