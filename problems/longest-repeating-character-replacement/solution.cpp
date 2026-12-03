class Solution {
public:
    int characterReplacement(string s, int k) {
        int counts[26] = {0}; // letter counts inside the window
        int left = 0;
        int maxCount = 0; // highest count of one letter seen in a window so far
        int best = 0;
        for (int right = 0; right < (int) s.size(); right++) {
            int letter = s[right] - 'A';
            counts[letter]++;
            maxCount = max(maxCount, counts[letter]);
            if ((right - left + 1) - maxCount > k) {
                // too many changes needed: slide the window one step
                counts[s[left] - 'A']--;
                left++;
            }
            best = max(best, right - left + 1);
        }
        return best;
    }
};
