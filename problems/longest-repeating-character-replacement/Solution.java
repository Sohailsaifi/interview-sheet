class Solution {
    public int characterReplacement(String s, int k) {
        int[] counts = new int[26]; // letter counts inside the window
        int left = 0;
        int maxCount = 0; // highest count of one letter seen in a window so far
        int best = 0;
        for (int right = 0; right < s.length(); right++) {
            int letter = s.charAt(right) - 'A';
            counts[letter]++;
            maxCount = Math.max(maxCount, counts[letter]);
            if ((right - left + 1) - maxCount > k) {
                // too many changes needed: slide the window one step
                counts[s.charAt(left) - 'A']--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
