class Solution {
    vector<vector<string>> result;
    vector<string> current;

    bool isPalindrome(const string& s, int lo, int hi) {
        while (lo < hi) {
            if (s[lo] != s[hi]) {
                return false;
            }
            lo++;
            hi--;
        }
        return true;
    }

    void backtrack(const string& s, int start) {
        if (start == (int) s.size()) {
            result.push_back(current);
            return;
        }
        for (int end = start; end < (int) s.size(); end++) {
            if (isPalindrome(s, start, end)) { // only cut off palindromic pieces
                current.push_back(s.substr(start, end - start + 1));
                backtrack(s, end + 1);
                current.pop_back();
            }
        }
    }

public:
    vector<vector<string>> partition(string s) {
        result.clear();
        current.clear();
        backtrack(s, 0);
        return result;
    }
};
