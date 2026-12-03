class Solution {
    private int[] parent;
    private int[] groupSize;

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]; // path halving: point to the grandparent
            x = parent[x];
        }
        return x;
    }

    private boolean union(int x, int y) {
        int a = find(x);
        int b = find(y);
        if (a == b) {
            return false; // already one group
        }
        if (groupSize[a] < groupSize[b]) {
            int t = a;
            a = b;
            b = t;
        }
        parent[b] = a; // hang the smaller group under the larger one
        groupSize[a] += groupSize[b];
        return true;
    }

    public int[] findRedundantConnection(int[][] edges) {
        int n = edges.length;
        parent = new int[n + 1]; // nodes are numbered 1 to n
        groupSize = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            groupSize[i] = 1;
        }
        for (int[] edge : edges) {
            if (!union(edge[0], edge[1])) {
                return edge; // its ends were already joined: this edge closes the cycle
            }
        }
        return new int[0];
    }
}
