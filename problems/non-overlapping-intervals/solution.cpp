class Solution {
public:
    int eraseOverlapIntervals(vector<vector<int>>& intervals) {
        // Earliest end first.
        sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {
            return a[1] < b[1];
        });
        int removed = 0;
        int lastEnd = intervals[0][1];
        for (int i = 1; i < (int) intervals.size(); i++) {
            if (intervals[i][0] >= lastEnd) {
                lastEnd = intervals[i][1]; // no overlap: keep it
            } else {
                removed++; // overlaps a kept interval
            }
        }
        return removed;
    }
};
