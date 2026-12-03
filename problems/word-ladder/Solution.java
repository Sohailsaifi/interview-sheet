class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        Set<String> words = new HashSet<>(wordList);
        if (!words.contains(endWord)) {
            return 0;
        }
        words.remove(beginWord); // never come back to the start
        Deque<String> queue = new ArrayDeque<>();
        queue.offer(beginWord);
        int length = 1; // beginWord itself is the first word of the ladder
        while (!queue.isEmpty()) {
            for (int size = queue.size(); size > 0; size--) { // one level of the BFS
                String word = queue.poll();
                if (word.equals(endWord)) {
                    return length;
                }
                char[] chars = word.toCharArray();
                for (int i = 0; i < chars.length; i++) {
                    char original = chars[i];
                    for (char letter = 'a'; letter <= 'z'; letter++) {
                        chars[i] = letter;
                        String next = new String(chars);
                        if (words.remove(next)) { // removing it marks it as visited
                            queue.offer(next);
                        }
                    }
                    chars[i] = original;
                }
            }
            length++;
        }
        return 0;
    }
}
