class Solution {
public:
    bool carPooling(vector<vector<int>>& trips, int capacity) {
        vector<pair<int, int>> events; // (location, change in passengers)
        for (const vector<int>& trip : trips) {
            events.push_back({trip[1], trip[0]});
            events.push_back({trip[2], -trip[0]});
        }
        // Pairs sort by location, then by change, so drop-offs come first at the same location.
        sort(events.begin(), events.end());
        int inside = 0;
        for (const auto& [location, change] : events) {
            inside += change;
            if (inside > capacity) {
                return false;
            }
        }
        return true;
    }
};
