class Solution {
    public int majorityElement(int[] nums) {
        Map<Integer, Integer> counts = new HashMap<>(); // value -> how many times we have seen it
        for (int num : nums) {
            int count = counts.getOrDefault(num, 0) + 1;
            counts.put(num, count);
            if (count > nums.length / 2) {
                return num;
            }
        }
        return -1; // not reached: a majority value always exists
    }
}
