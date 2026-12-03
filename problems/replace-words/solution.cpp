class Solution {
    struct TrieNode {
        TrieNode* children[26] = {}; // one slot per letter
        bool isRoot = false; // true when a dictionary root ends at this node
    };

    string shortestRoot(TrieNode* trie, const string& word) {
        TrieNode* node = trie;
        for (int i = 0; i < (int) word.size(); i++) {
            node = node->children[word[i] - 'a'];
            if (node == nullptr) {
                return word; // no root is a prefix of this word
            }
            if (node->isRoot) {
                return word.substr(0, i + 1); // the first root you meet is the shortest
            }
        }
        return word;
    }

public:
    string replaceWords(vector<string>& dictionary, string sentence) {
        TrieNode* trie = new TrieNode();
        for (auto& root : dictionary) {
            TrieNode* node = trie;
            for (char ch : root) {
                int i = ch - 'a';
                if (node->children[i] == nullptr) {
                    node->children[i] = new TrieNode();
                }
                node = node->children[i];
            }
            node->isRoot = true;
        }

        string out;
        istringstream words(sentence);
        string word;
        while (words >> word) {
            if (!out.empty()) {
                out += ' ';
            }
            out += shortestRoot(trie, word);
        }
        return out;
    }
};
