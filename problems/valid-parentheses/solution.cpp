class Solution {
public:
    bool isValid(string s) {
        unordered_map<char, char> partner = {{')', '('}, {']', '['}, {'}', '{'}}; // closer -> opener
        stack<char> st;
        for (char ch : s) {
            if (partner.count(ch)) {
                if (st.empty() || st.top() != partner[ch]) {
                    return false;
                }
                st.pop();
            } else {
                st.push(ch);
            }
        }
        return st.empty(); // anything left is still open
    }
};
