class Solution {
public:
    int maxProfit(vector<int>& prices) {
        // Best profit at the end of a day, in each of three states:
        // hold = you own a share, sold = you sold today (tomorrow is a cooldown),
        // rest = you own nothing and may buy tomorrow.
        // Before the first day you can't hold or have sold anything. Prices are never
        // negative, so hold + p can't overflow even while hold is INT_MIN.
        int hold = INT_MIN, sold = INT_MIN, rest = 0;
        for (int p : prices) {
            int newHold = max(hold, rest - p); // keep holding, or buy today
            int newSold = hold + p; // sell what you held
            int newRest = max(rest, sold); // keep resting, or finish a cooldown
            hold = newHold;
            sold = newSold;
            rest = newRest;
        }
        return max(sold, rest);
    }
};
