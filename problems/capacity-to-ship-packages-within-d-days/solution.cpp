class Solution {
    int daysNeeded(vector<int>& weights, int capacity) {
        int used = 1;
        int load = 0;
        for (int w : weights) {
            if (load + w > capacity) { // doesn't fit: this package starts a new day
                used++;
                load = 0;
            }
            load += w;
        }
        return used;
    }

public:
    int shipWithinDays(vector<int>& weights, int days) {
        int lo = *max_element(weights.begin(), weights.end()); // the heaviest package
        int hi = accumulate(weights.begin(), weights.end(), 0); // everything in one day
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (daysNeeded(weights, mid) <= days) {
                hi = mid; // big enough: try smaller
            } else {
                lo = mid + 1; // too small
            }
        }
        return lo;
    }
};
