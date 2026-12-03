class Solution {
    public int change(int amount, int[] coins) {
        // ways[i][a] = ways to make a with the first i coins
        //            = ways[i - 1][a] (no more of coin i) + ways[i][a - coin] (one more coin i)
        // One row is enough; looping over coins outside counts each combination once.
        // Entries for other amounts may overflow and wrap, but every entry that adds up
        // to the answer is at most the answer, so the result is still exact.
        int[] ways = new int[amount + 1];
        ways[0] = 1; // one way to make 0: take nothing
        for (int coin : coins) {
            for (int a = coin; a <= amount; a++) {
                ways[a] += ways[a - coin];
            }
        }
        return ways[amount];
    }
}
