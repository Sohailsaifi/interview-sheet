class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        int n = heights.size();
        stack<int> st; // indexes of bars, heights increasing from bottom to top
        int best = 0;
        for (int i = 0; i <= n; i++) {
            int current = i < n ? heights[i] : 0; // the extra 0 flushes the stack
            while (!st.empty() && heights[st.top()] > current) {
                int height = heights[st.top()];
                st.pop();
                int left = st.empty() ? -1 : st.top(); // nearest shorter bar on the left
                best = max(best, height * (i - left - 1));
            }
            st.push(i);
        }
        return best;
    }
};
