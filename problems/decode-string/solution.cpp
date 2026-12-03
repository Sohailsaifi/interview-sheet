class Solution {
public:
    string decodeString(string s) {
        stack<pair<string, int>> st; // (text before this group, repeat count)
        string current;
        int num = 0;
        for (char ch : s) {
            if (isdigit(ch)) {
                num = num * 10 + (ch - '0');
            } else if (ch == '[') {
                st.push({move(current), num}); // move, so the text is not copied
                current.clear();
                num = 0;
            } else if (ch == ']') {
                string before = move(st.top().first);
                int count = st.top().second;
                st.pop();
                for (int i = 0; i < count; i++) {
                    before += current;
                }
                current = move(before);
            } else {
                current += ch;
            }
        }
        return current;
    }
};
