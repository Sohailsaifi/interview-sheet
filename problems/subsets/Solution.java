class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] nums, int start, List<Integer> current, List<List<Integer>> result) {
        result.add(new ArrayList<>(current)); // every partial subset is an answer
        for (int i = start; i < nums.length; i++) {
            current.add(nums[i]);                    // choose nums[i]
            backtrack(nums, i + 1, current, result); // explore with later numbers only
            current.remove(current.size() - 1);      // undo the choice
        }
    }
}
