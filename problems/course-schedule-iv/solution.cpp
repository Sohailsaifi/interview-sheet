class Solution {
public:
    vector<bool> checkIfPrerequisite(int numCourses, vector<vector<int>>& prerequisites, vector<vector<int>>& queries) {
        int n = numCourses;
        vector<vector<int>> unlocks(n); // course -> courses that need it first
        vector<int> indegree(n, 0);
        for (const auto& pair : prerequisites) {
            unlocks[pair[0]].push_back(pair[1]);
            indegree[pair[1]]++;
        }

        vector<vector<bool>> isPre(n, vector<bool>(n, false)); // isPre[a][b]: course a must come before course b
        queue<int> ready;
        for (int c = 0; c < n; c++) {
            if (indegree[c] == 0) {
                ready.push(c);
            }
        }
        while (!ready.empty()) {
            int course = ready.front(); // all of its prerequisites are already in the table
            ready.pop();
            for (int next : unlocks[course]) {
                isPre[course][next] = true;
                for (int earlier = 0; earlier < n; earlier++) {
                    if (isPre[earlier][course]) {
                        isPre[earlier][next] = true; // a prerequisite of course is one of next too
                    }
                }
                if (--indegree[next] == 0) {
                    ready.push(next);
                }
            }
        }

        vector<bool> answers;
        for (const auto& query : queries) {
            answers.push_back(isPre[query[0]][query[1]]);
        }
        return answers;
    }
};
