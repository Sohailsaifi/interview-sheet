class WordDictionary {
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26]; // one slot per letter
        boolean isWord; // true when a word ends at this node
    }

    private final TrieNode root = new TrieNode();

    public WordDictionary() {
    }

    public void addWord(String word) {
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
        return match(root, word, 0);
    }

    // Can word[i..] be spelled from this node down to the end of a word?
    private boolean match(TrieNode node, String word, int i) {
        if (i == word.length()) {
            return node.isWord;
        }
        char ch = word.charAt(i);
        if (ch == '.') {
            // a dot can be any letter, so try every child
            for (TrieNode child : node.children) {
                if (child != null && match(child, word, i + 1)) {
                    return true;
                }
            }
            return false;
        }
        TrieNode child = node.children[ch - 'a'];
        return child != null && match(child, word, i + 1);
    }
}
