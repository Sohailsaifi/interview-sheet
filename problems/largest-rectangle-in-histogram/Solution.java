class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length;
        Deque<Integer> stack = new ArrayDeque<>(); // indexes of bars, heights increasing from bottom to top
        int best = 0;
        for (int i = 0; i <= n; i++) {
            int current = i < n ? heights[i] : 0; // the extra 0 flushes the stack
            while (!stack.isEmpty() && heights[stack.peek()] > current) {
                int height = heights[stack.pop()];
                int left = stack.isEmpty() ? -1 : stack.peek(); // nearest shorter bar on the left
                best = Math.max(best, height * (i - left - 1));
            }
            stack.push(i);
        }
        return best;
    }
}
