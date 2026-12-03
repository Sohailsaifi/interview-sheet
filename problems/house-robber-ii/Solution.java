class Solution {
    public int rob(int[] nums) {
        int n = nums.length;
        if (n == 1) {
            return nums[0];
        }
        // The first and last houses are neighbors, so at most one of them is robbed:
        // solve the street without the last house, then without the first, and keep the better.
        return Math.max(robLine(nums, 0, n - 2), robLine(nums, 1, n - 1));
    }

    // House Robber on nums[lo..hi]: best(i) = max(best(i - 1), best(i - 2) + nums[i])
    private int robLine(int[] nums, int lo, int hi) {
        int twoBack = 0, oneBack = 0;
        for (int i = lo; i <= hi; i++) {
            int here = Math.max(oneBack, twoBack + nums[i]);
            twoBack = oneBack;
            oneBack = here;
        }
        return oneBack;
    }
}
