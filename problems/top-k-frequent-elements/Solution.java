class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> counts = new HashMap<>();
        for (int num : nums) {
            counts.merge(num, 1, Integer::sum);
        }
        // Min-heap of {count, value}, ordered by count, at most k pairs.
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (Map.Entry<Integer, Integer> entry : counts.entrySet()) {
            heap.offer(new int[] {entry.getValue(), entry.getKey()});
            if (heap.size() > k) {
                heap.poll(); // drop the least frequent
            }
        }
        int[] answer = new int[heap.size()];
        for (int i = 0; i < answer.length; i++) {
            answer[i] = heap.poll()[1];
        }
        return answer;
    }
}
