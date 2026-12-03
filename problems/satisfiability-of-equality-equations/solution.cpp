class Solution {
    int parent[26]; // one group per letter

    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]; // path halving: point to the grandparent
            x = parent[x];
        }
        return x;
    }

public:
    bool equationsPossible(vector<string>& equations) {
        for (int i = 0; i < 26; i++) {
            parent[i] = i;
        }
        for (const string& eq : equations) {
            if (eq[1] == '=') { // "a==b": both letters must hold the same value
                parent[find(eq[0] - 'a')] = find(eq[3] - 'a');
            }
        }
        for (const string& eq : equations) {
            if (eq[1] == '!' && find(eq[0] - 'a') == find(eq[3] - 'a')) {
                return false; // "a!=b", but a and b were forced into one group
            }
        }
        return true;
    }
};
