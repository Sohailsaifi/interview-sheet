class Solution {
    public boolean checkInclusion(String s1, String s2) {
        int m = s1.length();
        if (m > s2.length()) {
            return false;
        }
        int[] need = new int[26]; // letter counts of s1
        int[] window = new int[26]; // letter counts of the current block of s2
        for (int i = 0; i < m; i++) {
            need[s1.charAt(i) - 'a']++;
            window[s2.charAt(i) - 'a']++;
        }
        if (Arrays.equals(window, need)) {
            return true;
        }
        for (int right = m; right < s2.length(); right++) {
            window[s2.charAt(right) - 'a']++; // letter entering
            window[s2.charAt(right - m) - 'a']--; // letter leaving
            if (Arrays.equals(window, need)) {
                return true;
            }
        }
        return false;
    }
}
