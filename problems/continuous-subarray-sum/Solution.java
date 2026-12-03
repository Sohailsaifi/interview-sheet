class Solution {
    public boolean checkSubarraySum(int[] nums, int k) {
        Map<Integer, Integer> first = new HashMap<>(); // remainder -> first index where the prefix sum had it
        first.put(0, -1); // the empty prefix
        int rem = 0;
        for (int i = 0; i < nums.length; i++) {
            rem = (rem + nums[i]) % k;
            Integer seenAt = first.get(rem);
            if (seenAt == null) {
                first.put(rem, i); // keep only the earliest index
            } else if (i - seenAt >= 2) {
                return true;
            }
        }
        return false;
    }
}
