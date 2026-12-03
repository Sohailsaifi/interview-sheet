class Solution {
public:
    vector<int> partitionLabels(string s) {
        int last[26] = {}; // last position of each letter
        for (int i = 0; i < (int) s.size(); i++) {
            last[s[i] - 'a'] = i;
        }
        vector<int> sizes;
        int start = 0, end = 0;
        for (int i = 0; i < (int) s.size(); i++) {
            end = max(end, last[s[i] - 'a']); // this part must reach the last copy
            if (i == end) {
                // every letter seen in this part ends here, so it is safe to cut
                sizes.push_back(end - start + 1);
                start = i + 1;
            }
        }
        return sizes;
    }
};
