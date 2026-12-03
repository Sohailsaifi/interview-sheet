class Solution {
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26]; // one slot per letter
        boolean isRoot; // true when a dictionary root ends at this node
    }

    public String replaceWords(List<String> dictionary, String sentence) {
        TrieNode trie = new TrieNode();
        for (String root : dictionary) {
            TrieNode node = trie;
            for (char ch : root.toCharArray()) {
                int i = ch - 'a';
                if (node.children[i] == null) {
                    node.children[i] = new TrieNode();
                }
                node = node.children[i];
            }
            node.isRoot = true;
        }

        StringBuilder out = new StringBuilder();
        for (String word : sentence.split(" ")) {
            if (out.length() > 0) {
                out.append(' ');
            }
            out.append(shortestRoot(trie, word));
        }
        return out.toString();
    }

    private String shortestRoot(TrieNode trie, String word) {
        TrieNode node = trie;
        for (int i = 0; i < word.length(); i++) {
            node = node.children[word.charAt(i) - 'a'];
            if (node == null) {
                return word; // no root is a prefix of this word
            }
            if (node.isRoot) {
                return word.substring(0, i + 1); // the first root you meet is the shortest
            }
        }
        return word;
    }
}
