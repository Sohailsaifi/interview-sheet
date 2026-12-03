class Trie {
    struct TrieNode {
        TrieNode* children[26] = {}; // one slot per letter
        bool isWord = false; // true when a word ends at this node
    };

    TrieNode* root = new TrieNode();

    // Follow text letter by letter; nullptr means the path breaks off.
    TrieNode* walk(const string& text) {
        TrieNode* node = root;
        for (char ch : text) {
            node = node->children[ch - 'a'];
            if (node == nullptr) {
                return nullptr;
            }
        }
        return node;
    }

public:
    Trie() {
    }

    void insert(string word) {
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
        TrieNode* node = walk(word);
        return node != nullptr && node->isWord;
    }

    bool startsWith(string prefix) {
        return walk(prefix) != nullptr;
    }
};
