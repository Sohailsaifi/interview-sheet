class Solution {
    struct TrieNode {
        TrieNode* children[26] = {}; // one slot per letter
        string word; // the full word that ends at this node, or empty
    };

    vector<string> found;

    bool isLeaf(TrieNode* node) {
        for (TrieNode* child : node->children) {
            if (child != nullptr) {
                return false;
            }
        }
        return true;
    }

    void dfs(vector<vector<char>>& board, int r, int c, TrieNode* parent) {
        if (r < 0 || r >= (int) board.size() || c < 0 || c >= (int) board[0].size()) {
            return;
        }
        char ch = board[r][c];
        if (ch == '#' || parent->children[ch - 'a'] == nullptr) {
            return; // a used cell, or no word continues with this letter
        }
        TrieNode* node = parent->children[ch - 'a'];
        if (!node->word.empty()) {
            found.push_back(node->word);
            node->word.clear(); // report each word only once
        }
        board[r][c] = '#'; // mark the cell as used on this path
        dfs(board, r + 1, c, node);
        dfs(board, r - 1, c, node);
        dfs(board, r, c + 1, node);
        dfs(board, r, c - 1, node);
        board[r][c] = ch; // free the cell again when backtracking
        if (node->word.empty() && isLeaf(node)) {
            parent->children[ch - 'a'] = nullptr; // prune: nothing is left to find below this node
            delete node;
        }
    }

public:
    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        TrieNode* root = new TrieNode();
        for (auto& w : words) {
            TrieNode* node = root;
            for (char ch : w) {
                int i = ch - 'a';
                if (node->children[i] == nullptr) {
                    node->children[i] = new TrieNode();
                }
                node = node->children[i];
            }
            node->word = w;
        }

        found.clear();
        for (int r = 0; r < (int) board.size(); r++) {
            for (int c = 0; c < (int) board[0].size(); c++) {
                dfs(board, r, c, root);
            }
        }
        return found;
    }
};
