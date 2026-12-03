class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int minPrice = prices[0]; // cheapest day so far: the left edge of the window
        int best = 0;
        for (int price : prices) {
            best = max(best, price - minPrice); // sell today
            minPrice = min(minPrice, price);
        }
        return best;
    }
};
