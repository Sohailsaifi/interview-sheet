class Solution {
    public List<Integer> partitionLabels(String s) {
        int[] last = new int[26]; // last position of each letter
        for (int i = 0; i < s.length(); i++) {
            last[s.charAt(i) - 'a'] = i;
        }
        List<Integer> sizes = new ArrayList<>();
        int start = 0, end = 0;
        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']); // this part must reach the last copy
            if (i == end) {
                // every letter seen in this part ends here, so it is safe to cut
                sizes.add(end - start + 1);
                start = i + 1;
            }
        }
        return sizes;
    }
}
