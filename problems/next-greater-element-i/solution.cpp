class Solution {
public:
    vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
        unordered_map<int, int> nextGreater; // value -> first larger value to its right
        stack<int> st; // values still waiting, decreasing from bottom to top
        for (int x : nums2) {
            while (!st.empty() && st.top() < x) {
                nextGreater[st.top()] = x;
                st.pop();
            }
            st.push(x);
        }
        vector<int> answer;
        for (int x : nums1) {
            auto it = nextGreater.find(x);
            answer.push_back(it == nextGreater.end() ? -1 : it->second);
        }
        return answer;
    }
};
