class Solution {
    public boolean canJump(int[] nums) {
        int farthest = 0; // farthest index you can reach from the indexes seen so far
        for (int i = 0; i < nums.length; i++) {
            if (i > farthest) {
                return false; // no earlier index reaches i, so nothing after it is reachable
            }
            farthest = Math.max(farthest, i + nums[i]);
        }
        return true;
    }
}
