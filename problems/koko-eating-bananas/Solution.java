class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int lo = 1;
        int hi = 0;
        for (int pile : piles) {
            hi = Math.max(hi, pile); // speed max(piles) always works
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (hoursNeeded(piles, mid) <= h) {
                hi = mid; // fast enough: try slower speeds
            } else {
                lo = mid + 1; // too slow
            }
        }
        return lo;
    }

    private long hoursNeeded(int[] piles, int k) {
        long hours = 0; // can pass the int range at slow speeds
        for (int pile : piles) {
            hours += (pile + k - 1) / k; // ceil(pile / k)
        }
        return hours;
    }
}
