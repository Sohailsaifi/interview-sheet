class Solution {
public:
    int change(int amount, vector<int>& coins) {
        // ways[i][a] = ways to make a with the first i coins
        //            = ways[i - 1][a] (no more of coin i) + ways[i][a - coin] (one more coin i)
        // One row is enough; looping over coins outside counts each combination once.
        // Entries for other amounts can exceed int even when the answer fits. Unsigned
        // numbers wrap around safely (signed overflow is undefined), and every entry
        // that adds up to the answer is at most the answer, so the result is exact.
        vector<unsigned int> ways(amount + 1, 0);
        ways[0] = 1; // one way to make 0: take nothing
        for (int coin : coins) {
            for (int a = coin; a <= amount; a++) {
                ways[a] += ways[a - coin];
            }
        }
        return (int) ways[amount];
    }
};
