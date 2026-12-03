class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> words(wordDict.begin(), wordDict.end());
        int longest = 0;
        for (auto& w : wordDict) {
            longest = max(longest, (int) w.size());
        }
        int n = s.size();
        // can[i] is true when the first i characters split into dictionary words
        vector<bool> can(n + 1, false);
        can[0] = true; // the empty prefix needs no words
        for (int i = 1; i <= n; i++) {
            // the last word is s[j..i); it can't be longer than the longest word
            for (int j = max(0, i - longest); j < i; j++) {
                if (can[j] && words.count(s.substr(j, i - j))) {
                    can[i] = true;
                    break;
                }
            }
        }
        return can[n];
    }
};
