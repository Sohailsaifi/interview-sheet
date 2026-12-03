class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        stack<int> st;
        for (const string& token : tokens) {
            if (token == "+" || token == "-" || token == "*" || token == "/") {
                int b = st.top(); // right operand comes off first
                st.pop();
                int a = st.top();
                st.pop();
                if (token == "+") {
                    st.push(a + b);
                } else if (token == "-") {
                    st.push(a - b);
                } else if (token == "*") {
                    st.push(a * b);
                } else {
                    st.push(a / b); // C++ division truncates toward zero
                }
            } else {
                st.push(stoi(token));
            }
        }
        return st.top();
    }
};
