class Solution {
    private int bestStart = 0, bestLen = 1;

    public String longestPalindrome(String s) {
        bestStart = 0;
        bestLen = 1;
        for (int center = 0; center < s.length(); center++) {
            expand(s, center, center); // odd lengths sit on one letter
            expand(s, center, center + 1); // even lengths sit between two letters
        }
        return s.substring(bestStart, bestStart + bestLen);
    }

    // s[lo..hi] is a palindrome when s[lo] == s[hi] and s[lo + 1..hi - 1] is one
    private void expand(String s, int lo, int hi) {
        while (lo >= 0 && hi < s.length() && s.charAt(lo) == s.charAt(hi)) {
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
