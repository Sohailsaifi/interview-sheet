class Solution {
public:
    int numDecodings(string s) {
        int n = s.size();
        // ways[i] = ways to decode the first i characters; the empty prefix has 1 way
        vector<int> ways(n + 1, 0);
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            if (s[i - 1] != '0') { // the last character alone is a letter from 1 to 9
                ways[i] += ways[i - 1];
            }
            if (i >= 2) {
                int pair = (s[i - 2] - '0') * 10 + (s[i - 1] - '0');
                if (pair >= 10 && pair <= 26) { // the last two characters form 10 to 26
                    ways[i] += ways[i - 2];
                }
            }
        }
        return ways[n];
    }
};
