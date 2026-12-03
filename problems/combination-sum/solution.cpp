class Solution {
    vector<vector<int>> result;
    vector<int> current;

    void backtrack(const vector<int>& candidates, int start, int remaining) {
        if (remaining == 0) {
            result.push_back(current);
            return;
        }
        for (int i = start; i < (int) candidates.size(); i++) {
            if (candidates[i] > remaining) {
                break; // every later candidate is even bigger
            }
            current.push_back(candidates[i]);
            backtrack(candidates, i, remaining - candidates[i]); // i, not i + 1: it may repeat
            current.pop_back();
        }
    }

public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end()); // lets the loop stop early once a candidate is too big
        result.clear();
        current.clear();
        backtrack(candidates, 0, target);
        return result;
    }
};
