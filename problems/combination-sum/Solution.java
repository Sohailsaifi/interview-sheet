class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        Arrays.sort(candidates); // lets the loop stop early once a candidate is too big
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, 0, target, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] candidates, int start, int remaining,
            List<Integer> current, List<List<Integer>> result) {
        if (remaining == 0) {
            result.add(new ArrayList<>(current));
            return;
        }
        for (int i = start; i < candidates.length; i++) {
            if (candidates[i] > remaining) {
                break; // every later candidate is even bigger
            }
            current.add(candidates[i]);
            backtrack(candidates, i, remaining - candidates[i], current, result); // i, not i + 1: it may repeat
            current.remove(current.size() - 1);
        }
    }
}
