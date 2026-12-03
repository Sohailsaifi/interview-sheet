class MinStack {
    // Each entry is {value, smallest value from this entry down to the bottom}.
    vector<pair<int, int>> st;

public:
    MinStack() {
    }

    void push(int val) {
        int currentMin = st.empty() ? val : min(val, st.back().second);
        st.push_back({val, currentMin});
    }

    void pop() {
        st.pop_back();
    }

    int top() {
        return st.back().first;
    }

    int getMin() {
        return st.back().second;
    }
};
