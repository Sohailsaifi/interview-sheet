class Solution {
    vector<string> result;
    string current;

    void backtrack(int n, int opened, int closed) {
        if ((int) current.size() == 2 * n) {
            result.push_back(current);
            return;
        }
        if (opened < n) { // room for another "("
            current.push_back('(');
            backtrack(n, opened + 1, closed);
            current.pop_back();
        }
        if (closed < opened) { // a ")" must close an earlier "("
            current.push_back(')');
            backtrack(n, opened, closed + 1);
            current.pop_back();
        }
    }

public:
    vector<string> generateParenthesis(int n) {
        result.clear();
        current.clear();
        backtrack(n, 0, 0);
        return result;
    }
};
