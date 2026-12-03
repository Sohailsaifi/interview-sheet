class Solution {
public:
    string longestPalindrome(string s) {
        int n = s.size();
        int bestStart = 0, bestLen = 1;
        for (int center = 0; center < n; center++) {
            // odd lengths sit on one letter, even lengths between two letters
            for (int width = 0; width <= 1; width++) {
                int lo = center, hi = center + width;
                // s[lo..hi] is a palindrome when s[lo] == s[hi] and s[lo + 1..hi - 1] is one
                while (lo >= 0 && hi < n && s[lo] == s[hi]) {
                    lo--;
                    hi++;
                }
                // the loop stopped one step past each end
                if (hi - lo - 1 > bestLen) {
                    bestStart = lo + 1;
                    bestLen = hi - lo - 1;
                }
            }
        }
        return s.substr(bestStart, bestLen);
    }
};
