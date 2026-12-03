class Solution {
    public int singleNumber(int[] nums) {
        int result = 0;
        for (int x : nums) {
            result ^= x; // x ^ x = 0, so every pair cancels out
        }
        return result;
    }
}
