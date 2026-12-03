class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> unlocks(numCourses); // course -> courses that need it first
        vector<int> indegree(numCourses, 0);     // prerequisites each course still waits for
        for (const auto& pair : prerequisites) {
            unlocks[pair[1]].push_back(pair[0]);
            indegree[pair[0]]++;
        }

        queue<int> ready;
        for (int c = 0; c < numCourses; c++) {
            if (indegree[c] == 0) {
                ready.push(c);
            }
        }
        int taken = 0;
        while (!ready.empty()) {
            int course = ready.front();
            ready.pop();
            taken++;
            for (int dependent : unlocks[course]) {
                if (--indegree[dependent] == 0) {
                    ready.push(dependent);
                }
            }
        }

        // Courses on a cycle never reach indegree 0, so they are never taken.
        return taken == numCourses;
    }
};
