class Solution {
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26]; // one slot per letter
        String word; // the full word that ends at this node, or null
    }

    private char[][] board;
    private List<String> found;

    public List<String> findWords(char[][] board, String[] words) {
        TrieNode root = new TrieNode();
        for (String w : words) {
            TrieNode node = root;
            for (char ch : w.toCharArray()) {
                int i = ch - 'a';
                if (node.children[i] == null) {
                    node.children[i] = new TrieNode();
                }
                node = node.children[i];
            }
            node.word = w;
        }

        this.board = board;
        this.found = new ArrayList<>();
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                dfs(r, c, root);
            }
        }
        return found;
    }

    private void dfs(int r, int c, TrieNode parent) {
        if (r < 0 || r >= board.length || c < 0 || c >= board[0].length) {
            return;
        }
        char ch = board[r][c];
        if (ch == '#' || parent.children[ch - 'a'] == null) {
            return; // a used cell, or no word continues with this letter
        }
        TrieNode node = parent.children[ch - 'a'];
        if (node.word != null) {
            found.add(node.word);
            node.word = null; // report each word only once
        }
        board[r][c] = '#'; // mark the cell as used on this path
        dfs(r + 1, c, node);
        dfs(r - 1, c, node);
        dfs(r, c + 1, node);
        dfs(r, c - 1, node);
        board[r][c] = ch; // free the cell again when backtracking
        if (node.word == null && isLeaf(node)) {
            parent.children[ch - 'a'] = null; // prune: nothing is left to find below this node
        }
    }

    private boolean isLeaf(TrieNode node) {
        for (TrieNode child : node.children) {
            if (child != null) {
                return false;
            }
        }
        return true;
    }
}
