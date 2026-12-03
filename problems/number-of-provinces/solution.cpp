class Solution {
    vector<int> parent;
    vector<int> groupSize;

    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]; // path halving: point to the grandparent
            x = parent[x];
        }
        return x;
    }

    // Named unite because union is a C++ keyword.
    bool unite(int x, int y) {
        int a = find(x);
        int b = find(y);
        if (a == b) {
            return false; // already one group
        }
        if (groupSize[a] < groupSize[b]) {
            swap(a, b);
        }
        parent[b] = a; // hang the smaller group under the larger one
        groupSize[a] += groupSize[b];
        return true;
    }

public:
    int findCircleNum(vector<vector<int>>& isConnected) {
        int n = isConnected.size();
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0); // every city starts as its own group
        groupSize.assign(n, 1);
        int provinces = n;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (isConnected[i][j] == 1 && unite(i, j)) {
                    provinces--; // two provinces became one
                }
            }
        }
        return provinces;
    }
};
