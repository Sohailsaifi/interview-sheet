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
            return false; // already one group: this cable is spare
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

    public int makeConnected(int n, int[][] connections) {
        if (connections.length < n - 1) {
            return -1; // not enough cables to connect n computers
        }
        parent = new int[n];
        groupSize = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            groupSize[i] = 1;
        }
        int groups = n;
        for (int[] cable : connections) {
            if (union(cable[0], cable[1])) {
                groups--;
            }
        }
        return groups - 1; // one move joins two groups
    }
}
