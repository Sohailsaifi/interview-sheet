class Solution {
public:
    vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> unlocks(numCourses); // course -> courses that need it first
        vector<int> indegree(numCourses, 0);     // prerequisites each course still waits for
        for (const auto& edge : prerequisites) {
            unlocks[edge[1]].push_back(edge[0]);
            indegree[edge[0]]++;
        }

        queue<int> ready;
        for (int c = 0; c < numCourses; c++) {
            if (indegree[c] == 0) {
                ready.push(c);
            }
        }
        vector<int> order;
        while (!ready.empty()) {
            int course = ready.front();
            ready.pop();
            order.push_back(course);
            for (int dependent : unlocks[course]) {
                if (--indegree[dependent] == 0) {
                    ready.push(dependent);
                }
            }
        }

        // Courses on a cycle never reach indegree 0, so they never get taken.
        if ((int) order.size() < numCourses) {
            return {};
        }
        return order;
    }
};
