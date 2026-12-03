class Solution {
public:
    int findMinArrowShots(vector<vector<int>>& points) {
        // Compare with <, not a[1] - b[1], which can overflow.
        sort(points.begin(), points.end(), [](const vector<int>& a, const vector<int>& b) {
            return a[1] < b[1];
        });
        int arrows = 1;
        int arrowX = points[0][1]; // shoot at the end of the balloon that ends first
        for (int i = 1; i < (int) points.size(); i++) {
            if (points[i][0] > arrowX) { // this balloon is missed: shoot a new arrow
                arrows++;
                arrowX = points[i][1];
            }
        }
        return arrows;
    }
};
