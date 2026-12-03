class WordDictionary {
    struct TrieNode {
        TrieNode* children[26] = {}; // one slot per letter
        bool isWord = false; // true when a word ends at this node
    };

    TrieNode* root = new TrieNode();

    // Can word[i..] be spelled from this node down to the end of a word?
    bool match(TrieNode* node, const string& word, int i) {
        if (i == (int) word.size()) {
            return node->isWord;
        }
        char ch = word[i];
        if (ch == '.') {
            // a dot can be any letter, so try every child
            for (TrieNode* child : node->children) {
                if (child != nullptr && match(child, word, i + 1)) {
                    return true;
                }
            }
            return false;
        }
        TrieNode* child = node->children[ch - 'a'];
        return child != nullptr && match(child, word, i + 1);
    }

public:
    WordDictionary() {
    }

    void addWord(string word) {
        TrieNode* node = root;
        for (char ch : word) {
            int i = ch - 'a';
            if (node->children[i] == nullptr) {
                node->children[i] = new TrieNode();
            }
            node = node->children[i];
        }
        node->isWord = true;
    }

    bool search(string word) {
        return match(root, word, 0);
    }
};
