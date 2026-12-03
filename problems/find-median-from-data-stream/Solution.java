class MedianFinder {
    private final PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder()); // smaller half
    private final PriorityQueue<Integer> high = new PriorityQueue<>(); // larger half

    public MedianFinder() {
    }

    public void addNum(int num) {
        // Pass the number through low, so everything in low stays <= everything in high.
        low.offer(num);
        high.offer(low.poll());
        // Keep low the same size as high, or one larger.
        if (high.size() > low.size()) {
            low.offer(high.poll());
        }
    }

    public double findMedian() {
        if (low.size() > high.size()) {
            return low.peek();
        }
        return (low.peek() + high.peek()) / 2.0;
    }
}
