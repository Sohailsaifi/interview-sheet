class Solution {
public:
    string minWindow(string s, string t) {
        vector<int> need(128, 0); // how many more of each character the window needs
        for (char ch : t) {
            need[ch]++;
        }
        int missing = t.size(); // required characters not yet covered
        int left = 0;
        int bestStart = 0;
        int bestLen = INT_MAX;
        for (int right = 0; right < (int) s.size(); right++) {
            char ch = s[right];
            if (need[ch] > 0) {
                missing--;
            }
            need[ch]--;
            while (missing == 0) { // the window covers t: try to shrink it
                if (right - left + 1 < bestLen) {
                    bestStart = left;
                    bestLen = right - left + 1;
                }
                char out = s[left];
                need[out]++;
                if (need[out] > 0) {
                    missing++; // we just gave away a required character
                }
                left++;
            }
        }
        return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
    }
};
