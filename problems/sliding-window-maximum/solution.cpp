class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> dq; // indices; their values decrease from front to back
        vector<int> result;
        for (int i = 0; i < (int) nums.size(); i++) {
            while (!dq.empty() && nums[dq.back()] <= nums[i]) {
                dq.pop_back(); // smaller values can never be a maximum again
            }
            dq.push_back(i);
            if (dq.front() <= i - k) {
                dq.pop_front(); // the front has slid out of the window
            }
            if (i >= k - 1) {
                result.push_back(nums[dq.front()]);
            }
        }
        return result;
    }
};
