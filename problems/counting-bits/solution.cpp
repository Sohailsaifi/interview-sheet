class Solution {
public:
    vector<int> countBits(int n) {
        // i has the same 1 bits as i >> 1 (i with its last bit dropped), plus its last bit
        vector<int> bits(n + 1, 0);
        for (int i = 1; i <= n; i++) {
            bits[i] = bits[i >> 1] + (i & 1);
        }
        return bits;
    }
};
