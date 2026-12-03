class Solution {
public:
    vector<int> eventualSafeNodes(vector<vector<int>>& graph) {
        int n = graph.size();
        vector<vector<int>> pointsHere(n); // v -> nodes with an edge into v
        vector<int> unconfirmed(n);        // edges not yet known to lead to safety
        for (int u = 0; u < n; u++) {
            unconfirmed[u] = graph[u].size();
            for (int v : graph[u]) {
                pointsHere[v].push_back(u);
            }
        }

        queue<int> q;
        for (int u = 0; u < n; u++) {
            if (unconfirmed[u] == 0) {
                q.push(u); // terminal nodes are safe
            }
        }
        vector<bool> safe(n, false);
        while (!q.empty()) {
            int v = q.front();
            q.pop();
            safe[v] = true;
            for (int u : pointsHere[v]) {
                if (--unconfirmed[u] == 0) { // every edge of u leads to a safe node
                    q.push(u);
                }
            }
        }

        vector<int> result;
        for (int u = 0; u < n; u++) {
            if (safe[u]) {
                result.push_back(u);
            }
        }
        return result;
    }
};
