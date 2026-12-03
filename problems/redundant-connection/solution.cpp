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
    vector<int> findRedundantConnection(vector<vector<int>>& edges) {
        int n = edges.size();
        parent.resize(n + 1); // nodes are numbered 1 to n
        iota(parent.begin(), parent.end(), 0);
        groupSize.assign(n + 1, 1);
        for (const auto& edge : edges) {
            if (!unite(edge[0], edge[1])) {
                return edge; // its ends were already joined: this edge closes the cycle
            }
        }
        return {};
    }
};
