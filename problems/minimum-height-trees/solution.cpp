class Solution {
public:
    vector<int> findMinHeightTrees(int n, vector<vector<int>>& edges) {
        if (n == 1) {
            return {0};
        }
        vector<vector<int>> neighbors(n);
        vector<int> degree(n, 0);
        for (const auto& e : edges) {
            neighbors[e[0]].push_back(e[1]);
            neighbors[e[1]].push_back(e[0]);
            degree[e[0]]++;
            degree[e[1]]++;
        }

        vector<int> leaves;
        for (int v = 0; v < n; v++) {
            if (degree[v] == 1) {
                leaves.push_back(v);
            }
        }
        int remaining = n;
        while (remaining > 2) {
            remaining -= leaves.size(); // peel off the whole layer at once
            vector<int> nextLeaves;
            for (int leaf : leaves) {
                for (int nb : neighbors[leaf]) {
                    if (--degree[nb] == 1) { // nb just became a leaf
                        nextLeaves.push_back(nb);
                    }
                }
            }
            leaves = nextLeaves;
        }
        return leaves;
    }
};
