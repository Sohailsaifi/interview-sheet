class Solution {
    vector<vector<int>> result;
    vector<int> current;

    void backtrack(const vector<int>& nums, int start) {
        result.push_back(current); // every partial subset is an answer
        for (int i = start; i < (int) nums.size(); i++) {
            current.push_back(nums[i]); // choose nums[i]
            backtrack(nums, i + 1);     // explore with later numbers only
            current.pop_back();         // undo the choice
        }
    }

public:
    vector<vector<int>> subsets(vector<int>& nums) {
        result.clear();
        current.clear();
        backtrack(nums, 0);
        return result;
    }
};
