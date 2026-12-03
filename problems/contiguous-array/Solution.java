class Solution {
    public int findMaxLength(int[] nums) {
        Map<Integer, Integer> first = new HashMap<>(); // balance -> first index where it appeared
        first.put(0, -1); // the empty prefix
        int balance = 0; // (number of 1s) - (number of 0s) so far
        int best = 0;
        for (int i = 0; i < nums.length; i++) {
            balance += nums[i] == 1 ? 1 : -1;
            Integer seenAt = first.get(balance);
            if (seenAt == null) {
                first.put(balance, i);
            } else {
                best = Math.max(best, i - seenAt);
            }
        }
        return best;
    }
}
