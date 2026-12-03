class Solution {
    public int coinChange(int[] coins, int amount) {
        int inf = amount + 1; // more coins than any real answer needs
        // fewest[a] = fewest coins that add up to a
        // fewest[a] = 1 + min(fewest[a - c]) over every coin c <= a
        int[] fewest = new int[amount + 1];
        Arrays.fill(fewest, inf);
        fewest[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (c <= a && fewest[a - c] + 1 < fewest[a]) {
                    fewest[a] = fewest[a - c] + 1;
                }
            }
        }
        return fewest[amount] == inf ? -1 : fewest[amount];
    }
}
