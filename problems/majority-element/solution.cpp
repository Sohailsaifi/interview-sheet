class Solution {
public:
    int majorityElement(vector<int>& nums) {
        unordered_map<int, int> counts; // value -> how many times we have seen it
        int half = nums.size() / 2;
        for (int num : nums) {
            counts[num]++;
            if (counts[num] > half) {
                return num;
            }
        }
        return -1; // not reached: a majority value always exists
    }
};
