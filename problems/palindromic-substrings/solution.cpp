class Solution {
public:
    int countSubstrings(string s) {
        int n = s.size();
        int count = 0;
        for (int center = 0; center < n; center++) {
            // odd lengths sit on one letter, even lengths between two letters
            for (int width = 0; width <= 1; width++) {
                int lo = center, hi = center + width;
                // s[lo..hi] is a palindrome when s[lo] == s[hi] and s[lo + 1..hi - 1] is one,
                // so every successful step outward finds one more palindrome
                while (lo >= 0 && hi < n && s[lo] == s[hi]) {
                    count++;
                    lo--;
                    hi++;
                }
            }
        }
        return count;
    }
};
