class Solution {
    public int leastInterval(char[] tasks, int n) {
        int[] counts = new int[26];
        for (char task : tasks) {
            counts[task - 'A']++;
        }
        // Max-heap of copies left per letter.
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (int count : counts) {
            if (count > 0) {
                heap.offer(count);
            }
        }
        int time = 0;
        while (!heap.isEmpty()) {
            List<Integer> leftovers = new ArrayList<>();
            int ran = 0;
            // One round: up to n + 1 different letters, most copies first.
            for (int slot = 0; slot <= n && !heap.isEmpty(); slot++) {
                int count = heap.poll();
                ran++;
                if (count > 1) {
                    leftovers.add(count - 1);
                }
            }
            heap.addAll(leftovers);
            // A full round costs n + 1 slots (idle included); the last one only what ran.
            time += heap.isEmpty() ? ran : n + 1;
        }
        return time;
    }
}
