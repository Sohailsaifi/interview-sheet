class Solution {
    public int lengthOfLIS(int[] nums) {
        int n = nums.length;
        // length[i] = longest strictly increasing subsequence that ends at nums[i]
        // length[i] = 1 + max(length[j]) over every j < i with nums[j] < nums[i]
        int[] length = new int[n];
        int best = 0;
        for (int i = 0; i < n; i++) {
            length[i] = 1; // nums[i] on its own
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i] && length[j] + 1 > length[i]) {
                    length[i] = length[j] + 1;
                }
            }
            best = Math.max(best, length[i]);
        }
        return best;
    }
}
