class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        unordered_set<string> words(wordList.begin(), wordList.end());
        if (words.count(endWord) == 0) {
            return 0;
        }
        words.erase(beginWord); // never come back to the start
        queue<string> q;
        q.push(beginWord);
        int length = 1; // beginWord itself is the first word of the ladder
        while (!q.empty()) {
            for (int size = q.size(); size > 0; size--) { // one level of the BFS
                string word = q.front();
                q.pop();
                if (word == endWord) {
                    return length;
                }
                for (int i = 0; i < (int) word.size(); i++) {
                    char original = word[i];
                    for (char letter = 'a'; letter <= 'z'; letter++) {
                        word[i] = letter;
                        if (words.erase(word) > 0) { // removing it marks it as visited
                            q.push(word);
                        }
                    }
                    word[i] = original;
                }
            }
            length++;
        }
        return 0;
    }
};
