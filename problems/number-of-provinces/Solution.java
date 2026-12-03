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

    public int findCircleNum(int[][] isConnected) {
        int n = isConnected.length;
        parent = new int[n];
        groupSize = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i; // every city starts as its own group
            groupSize[i] = 1;
        }
        int provinces = n;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (isConnected[i][j] == 1 && union(i, j)) {
                    provinces--; // two provinces became one
                }
            }
        }
        return provinces;
    }
}
