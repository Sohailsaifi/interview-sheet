class Solution {
    public List<Integer> findMinHeightTrees(int n, int[][] edges) {
        if (n == 1) {
            return Collections.singletonList(0);
        }
        List<List<Integer>> neighbors = new ArrayList<>();
        for (int v = 0; v < n; v++) {
            neighbors.add(new ArrayList<>());
        }
        int[] degree = new int[n];
        for (int[] e : edges) {
            neighbors.get(e[0]).add(e[1]);
            neighbors.get(e[1]).add(e[0]);
            degree[e[0]]++;
            degree[e[1]]++;
        }

        List<Integer> leaves = new ArrayList<>();
        for (int v = 0; v < n; v++) {
            if (degree[v] == 1) {
                leaves.add(v);
            }
        }
        int remaining = n;
        while (remaining > 2) {
            remaining -= leaves.size(); // peel off the whole layer at once
            List<Integer> nextLeaves = new ArrayList<>();
            for (int leaf : leaves) {
                for (int nb : neighbors.get(leaf)) {
                    if (--degree[nb] == 1) { // nb just became a leaf
                        nextLeaves.add(nb);
                    }
                }
            }
            leaves = nextLeaves;
        }
        return leaves;
    }
}
