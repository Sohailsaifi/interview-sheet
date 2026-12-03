class Solution {
    public int missingNumber(int[] nums) {
        // XOR all the indexes 0..n with all the values: every number that is present
        // shows up twice and cancels, so only the missing one is left
        int result = nums.length; // n has no index of its own, so start with it
        for (int i = 0; i < nums.length; i++) {
            result ^= i ^ nums[i];
        }
        return result;
    }
}
