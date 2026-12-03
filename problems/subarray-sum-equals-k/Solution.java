class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>(); // prefix sum -> how many times it has appeared
        count.put(0, 1); // the empty prefix before index 0
        int prefix = 0;
        int answer = 0;
        for (int num : nums) {
            prefix += num;
            answer += count.getOrDefault(prefix - k, 0);
            count.put(prefix, count.getOrDefault(prefix, 0) + 1);
        }
        return answer;
    }
}
