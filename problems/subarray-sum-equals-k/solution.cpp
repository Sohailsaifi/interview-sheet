class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<int, int> count; // prefix sum -> how many times it has appeared
        count[0] = 1; // the empty prefix before index 0
        int prefix = 0;
        int answer = 0;
        for (int num : nums) {
            prefix += num;
            auto it = count.find(prefix - k);
            if (it != count.end()) {
                answer += it->second;
            }
            count[prefix]++;
        }
        return answer;
    }
};
