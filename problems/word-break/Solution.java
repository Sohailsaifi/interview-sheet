class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        Set<String> words = new HashSet<>(wordDict);
        int longest = 0;
        for (String w : wordDict) {
            longest = Math.max(longest, w.length());
        }
        int n = s.length();
        // can[i] is true when the first i characters split into dictionary words
        boolean[] can = new boolean[n + 1];
        can[0] = true; // the empty prefix needs no words
        for (int i = 1; i <= n; i++) {
            // the last word is s[j..i); it can't be longer than the longest word
            for (int j = Math.max(0, i - longest); j < i; j++) {
                if (can[j] && words.contains(s.substring(j, i))) {
                    can[i] = true;
                    break;
                }
            }
        }
        return can[n];
    }
}
