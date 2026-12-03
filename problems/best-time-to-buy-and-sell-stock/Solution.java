class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = prices[0]; // cheapest day so far: the left edge of the window
        int best = 0;
        for (int price : prices) {
            best = Math.max(best, price - minPrice); // sell today
            minPrice = Math.min(minPrice, price);
        }
        return best;
    }
}
