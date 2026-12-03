class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        min_price = prices[0]  # cheapest day so far: the left edge of the window
        best = 0
        for price in prices:
            best = max(best, price - min_price)  # sell today
            min_price = min(min_price, price)
        return best
