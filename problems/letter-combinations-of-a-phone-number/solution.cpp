class Solution {
    const vector<string> keys = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
    vector<string> result;
    string current;

    void backtrack(const string& digits, int i) {
        if (i == (int) digits.size()) {
            result.push_back(current);
            return;
        }
        for (char letter : keys[digits[i] - '0']) {
            current.push_back(letter); // choose a letter for digit i
            backtrack(digits, i + 1);
            current.pop_back();        // undo it
        }
    }

public:
    vector<string> letterCombinations(string digits) {
        result.clear();
        current.clear();
        if (digits.empty()) {
            return result;
        }
        backtrack(digits, 0);
        return result;
    }
};
