class Solution {
public:
    bool checkInclusion(string s1, string s2) {
        int m = s1.size();
        if (m > (int) s2.size()) {
            return false;
        }
        vector<int> need(26, 0); // letter counts of s1
        vector<int> window(26, 0); // letter counts of the current block of s2
        for (int i = 0; i < m; i++) {
            need[s1[i] - 'a']++;
            window[s2[i] - 'a']++;
        }
        if (window == need) {
            return true;
        }
        for (int right = m; right < (int) s2.size(); right++) {
            window[s2[right] - 'a']++; // letter entering
            window[s2[right - m] - 'a']--; // letter leaving
            if (window == need) {
                return true;
            }
        }
        return false;
    }
};
