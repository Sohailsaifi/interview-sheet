class Solution {
    public List<Integer> eventualSafeNodes(int[][] graph) {
        int n = graph.length;
        List<List<Integer>> pointsHere = new ArrayList<>(); // v -> nodes with an edge into v
        for (int v = 0; v < n; v++) {
            pointsHere.add(new ArrayList<>());
        }
        int[] unconfirmed = new int[n]; // edges not yet known to lead to safety
        for (int u = 0; u < n; u++) {
            unconfirmed[u] = graph[u].length;
            for (int v : graph[u]) {
                pointsHere.get(v).add(u);
            }
        }

        Deque<Integer> queue = new ArrayDeque<>();
        for (int u = 0; u < n; u++) {
            if (unconfirmed[u] == 0) {
                queue.offer(u); // terminal nodes are safe
            }
        }
        boolean[] safe = new boolean[n];
        while (!queue.isEmpty()) {
            int v = queue.poll();
            safe[v] = true;
            for (int u : pointsHere.get(v)) {
                if (--unconfirmed[u] == 0) { // every edge of u leads to a safe node
                    queue.offer(u);
                }
            }
        }

        List<Integer> result = new ArrayList<>();
        for (int u = 0; u < n; u++) {
            if (safe[u]) {
                result.add(u);
            }
        }
        return result;
    }
}
