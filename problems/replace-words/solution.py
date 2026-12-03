class TrieNode:
    def __init__(self):
        self.children = {}  # letter -> TrieNode
        self.is_root = False  # True when a dictionary root ends at this node


class Solution:
    def replaceWords(self, dictionary: List[str], sentence: str) -> str:
        trie = TrieNode()
        for root in dictionary:
            node = trie
            for ch in root:
                if ch not in node.children:
                    node.children[ch] = TrieNode()
                node = node.children[ch]
            node.is_root = True

        def shortest_root(word: str) -> str:
            node = trie
            for i, ch in enumerate(word):
                node = node.children.get(ch)
                if node is None:
                    return word  # no root is a prefix of this word
                if node.is_root:
                    return word[: i + 1]  # the first root you meet is the shortest
            return word

        return " ".join(shortest_root(word) for word in sentence.split(" "))
