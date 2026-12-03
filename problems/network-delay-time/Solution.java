class Solution {
    public int networkDelayTime(int[][] times, int n, int k) {
        List<List<int[]>> graph = new ArrayList<>(); // graph.get(u) = list of {v, w}
        for (int i = 0; i <= n; i++) {
            graph.add(new ArrayList<>());
        }
        for (int[] t : times) {
            graph.get(t[0]).add(new int[] {t[1], t[2]});
        }

        int[] dist = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[k] = 0;
        // {time, node}, smallest time first
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        heap.add(new int[] {0, k});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int d = top[0], u = top[1];
            if (d > dist[u]) {
                continue; // an old entry; u was already reached faster
            }
            for (int[] edge : graph.get(u)) {
                int v = edge[0], w = edge[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    heap.add(new int[] {dist[v], v});
                }
            }
        }

        int slowest = 0;
        for (int node = 1; node <= n; node++) {
            slowest = Math.max(slowest, dist[node]);
        }
        return slowest == Integer.MAX_VALUE ? -1 : slowest;
    }
}
