class Solution {
public:
    int maxArea(vector<int>& height) {
        int left = 0;
        int right = (int) height.size() - 1;
        int best = 0;
        while (left < right) {
            int area = min(height[left], height[right]) * (right - left);
            best = max(best, area);
            // the shorter line can't do better with any closer partner
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return best;
    }
};
