class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>(); // min-heap of the k largest numbers
        for (int num : nums) {
            heap.offer(num);
            if (heap.size() > k) {
                heap.poll(); // drop the smallest
            }
        }
        return heap.peek();
    }
}
