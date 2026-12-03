class Solution {
    public String minWindow(String s, String t) {
        int[] need = new int[128]; // how many more of each character the window needs
        for (int i = 0; i < t.length(); i++) {
            need[t.charAt(i)]++;
        }
        int missing = t.length(); // required characters not yet covered
        int left = 0;
        int bestStart = 0;
        int bestLen = Integer.MAX_VALUE;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            if (need[ch] > 0) {
                missing--;
            }
            need[ch]--;
            while (missing == 0) { // the window covers t: try to shrink it
                if (right - left + 1 < bestLen) {
                    bestStart = left;
                    bestLen = right - left + 1;
                }
                char out = s.charAt(left);
                need[out]++;
                if (need[out] > 0) {
                    missing++; // we just gave away a required character
                }
                left++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
    }
}
