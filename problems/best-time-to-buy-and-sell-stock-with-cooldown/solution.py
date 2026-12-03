class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        # Best profit at the end of a day, in each of three states:
        # hold = you own a share, sold = you sold today (tomorrow is a cooldown),
        # rest = you own nothing and may buy tomorrow.
        hold, sold, rest = float("-inf"), float("-inf"), 0  # before the first day
        for p in prices:
            # all three right-hand sides use yesterday's values
            hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
        return max(sold, rest)
