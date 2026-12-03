class Solution {
    vector<vector<int>> result;
    vector<int> current;
    vector<bool> used;

    void backtrack(const vector<int>& nums) {
        if (current.size() == nums.size()) {
            result.push_back(current);
            return;
        }
        for (int i = 0; i < (int) nums.size(); i++) {
            if (used[i]) {
                continue;
            }
            used[i] = true; // choose nums[i] for the next position
            current.push_back(nums[i]);
            backtrack(nums);    // fill the remaining positions
            current.pop_back(); // undo the choice
            used[i] = false;
        }
    }

public:
    vector<vector<int>> permute(vector<int>& nums) {
        result.clear();
        current.clear();
        used.assign(nums.size(), false);
        backtrack(nums);
        return result;
    }
};
