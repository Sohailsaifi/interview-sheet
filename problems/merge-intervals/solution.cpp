class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {
            return a[0] < b[0];
        });
        vector<vector<int>> merged;
        for (const vector<int>& interval : intervals) {
            if (merged.empty() || interval[0] > merged.back()[1]) {
                merged.push_back(interval); // starts a new group
            } else {
                merged.back()[1] = max(merged.back()[1], interval[1]); // overlaps: stretch the group
            }
        }
        return merged;
    }
};
