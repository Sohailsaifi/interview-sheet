class Trie {
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26]; // one slot per letter
        boolean isWord; // true when a word ends at this node
    }

    private final TrieNode root = new TrieNode();

    public Trie() {
    }

    public void insert(String word) {
        TrieNode node = root;
        for (char ch : word.toCharArray()) {
            int i = ch - 'a';
            if (node.children[i] == null) {
                node.children[i] = new TrieNode();
            }
            node = node.children[i];
        }
        node.isWord = true;
    }

    public boolean search(String word) {
        TrieNode node = walk(word);
        return node != null && node.isWord;
    }

    public boolean startsWith(String prefix) {
        return walk(prefix) != null;
    }

    // Follow text letter by letter; null means the path breaks off.
    private TrieNode walk(String text) {
        TrieNode node = root;
        for (char ch : text.toCharArray()) {
            node = node.children[ch - 'a'];
            if (node == null) {
                return null;
            }
        }
        return node;
    }
}
