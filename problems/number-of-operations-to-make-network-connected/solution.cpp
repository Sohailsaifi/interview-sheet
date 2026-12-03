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
            return false; // already one group: this cable is spare
        }
        if (groupSize[a] < groupSize[b]) {
            swap(a, b);
        }
        parent[b] = a; // hang the smaller group under the larger one
        groupSize[a] += groupSize[b];
        return true;
    }

public:
    int makeConnected(int n, vector<vector<int>>& connections) {
        if ((int) connections.size() < n - 1) {
            return -1; // not enough cables to connect n computers
        }
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0);
        groupSize.assign(n, 1);
        int groups = n;
        for (const auto& cable : connections) {
            if (unite(cable[0], cable[1])) {
                groups--;
            }
        }
        return groups - 1; // one move joins two groups
    }
};
