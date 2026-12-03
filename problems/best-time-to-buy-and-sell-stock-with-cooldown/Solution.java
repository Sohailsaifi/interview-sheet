class Solution {
    public int maxProfit(int[] prices) {
        // Best profit at the end of a day, in each of three states:
        // hold = you own a share, sold = you sold today (tomorrow is a cooldown),
        // rest = you own nothing and may buy tomorrow.
        // Before the first day you can't hold or have sold anything. Prices are never
        // negative, so hold + p can't overflow even while hold is MIN_VALUE.
        int hold = Integer.MIN_VALUE, sold = Integer.MIN_VALUE, rest = 0;
        for (int p : prices) {
            int newHold = Math.max(hold, rest - p); // keep holding, or buy today
            int newSold = hold + p; // sell what you held
            int newRest = Math.max(rest, sold); // keep resting, or finish a cooldown
            hold = newHold;
            sold = newSold;
            rest = newRest;
        }
        return Math.max(sold, rest);
    }
}
