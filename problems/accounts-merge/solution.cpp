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
    void unite(int x, int y) {
        int a = find(x);
        int b = find(y);
        if (a == b) {
            return;
        }
        if (groupSize[a] < groupSize[b]) {
            swap(a, b);
        }
        parent[b] = a; // hang the smaller group under the larger one
        groupSize[a] += groupSize[b];
    }

public:
    vector<vector<string>> accountsMerge(vector<vector<string>>& accounts) {
        int n = accounts.size();
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0); // every account starts as its own group
        groupSize.assign(n, 1);

        unordered_map<string, int> owner; // email -> first account that listed it
        for (int i = 0; i < n; i++) {
            for (int k = 1; k < (int) accounts[i].size(); k++) {
                const string& email = accounts[i][k];
                auto it = owner.find(email);
                if (it != owner.end()) {
                    unite(i, it->second); // a shared email means the same person
                } else {
                    owner[email] = i;
                }
            }
        }

        unordered_map<int, vector<string>> emailsOf; // group root -> all emails of that person
        for (const auto& [email, i] : owner) {
            emailsOf[find(i)].push_back(email);
        }
        vector<vector<string>> result;
        for (auto& [root, emails] : emailsOf) {
            sort(emails.begin(), emails.end());
            vector<string> merged = {accounts[root][0]}; // the name comes first
            merged.insert(merged.end(), emails.begin(), emails.end());
            result.push_back(merged);
        }
        return result;
    }
};
