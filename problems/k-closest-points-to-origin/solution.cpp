class Solution {
public:
    vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {
        priority_queue<pair<int, int>> heap; // max-heap of (squared distance, index)
        for (int i = 0; i < (int) points.size(); i++) {
            int dist = points[i][0] * points[i][0] + points[i][1] * points[i][1];
            heap.push({dist, i});
            if ((int) heap.size() > k) {
                heap.pop(); // drop the farthest
            }
        }
        vector<vector<int>> answer;
        while (!heap.empty()) {
            answer.push_back(points[heap.top().second]);
            heap.pop();
        }
        return answer;
    }
};
