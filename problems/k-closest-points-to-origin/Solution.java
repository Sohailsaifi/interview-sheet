class Solution {
    public int[][] kClosest(int[][] points, int k) {
        // Max-heap by squared distance: the farthest point kept so far is on top.
        PriorityQueue<int[]> heap = new PriorityQueue<>(
            (a, b) -> Integer.compare(squaredDistance(b), squaredDistance(a)));
        for (int[] point : points) {
            heap.offer(point);
            if (heap.size() > k) {
                heap.poll(); // drop the farthest
            }
        }
        return heap.toArray(new int[0][]);
    }

    private int squaredDistance(int[] point) {
        return point[0] * point[0] + point[1] * point[1];
    }
}
