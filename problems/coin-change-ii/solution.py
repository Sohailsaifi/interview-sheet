class Solution:
    def change(self, amount: int, coins: List[int]) -> int:
        # ways[i][a] = ways to make a with the first i coins
        #            = ways[i - 1][a] (no more of coin i) + ways[i][a - coin] (one more coin i)
        # One row is enough; looping over coins outside counts each combination once.
        ways = [0] * (amount + 1)
        ways[0] = 1  # one way to make 0: take nothing
        for coin in coins:
            for a in range(coin, amount + 1):
                ways[a] += ways[a - coin]
        return ways[amount]
