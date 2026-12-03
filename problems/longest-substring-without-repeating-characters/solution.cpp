class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        vector<int> last(128, -1); // character -> last index where it appeared
        int left = 0;
        int best = 0;
        for (int right = 0; right < (int) s.size(); right++) {
            unsigned char ch = s[right];
            if (last[ch] >= left) {
                left = last[ch] + 1; // jump past the earlier copy
            }
            last[ch] = right;
            best = max(best, right - left + 1);
        }
        return best;
    }
};
