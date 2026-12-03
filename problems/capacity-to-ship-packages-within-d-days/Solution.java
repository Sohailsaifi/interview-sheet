class Solution {
    public int shipWithinDays(int[] weights, int days) {
        int lo = 0; // the heaviest package
        int hi = 0; // everything in one day
        for (int w : weights) {
            lo = Math.max(lo, w);
            hi += w;
        }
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

    private int daysNeeded(int[] weights, int capacity) {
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
}
