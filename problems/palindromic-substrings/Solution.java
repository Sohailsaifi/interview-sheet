class Solution {
    public int countSubstrings(String s) {
        int count = 0;
        for (int center = 0; center < s.length(); center++) {
            count += countFrom(s, center, center); // odd lengths sit on one letter
            count += countFrom(s, center, center + 1); // even lengths sit between two letters
        }
        return count;
    }

    // s[lo..hi] is a palindrome when s[lo] == s[hi] and s[lo + 1..hi - 1] is one,
    // so every successful step outward finds one more palindrome
    private int countFrom(String s, int lo, int hi) {
        int found = 0;
        while (lo >= 0 && hi < s.length() && s.charAt(lo) == s.charAt(hi)) {
            found++;
            lo--;
            hi++;
        }
        return found;
    }
}
