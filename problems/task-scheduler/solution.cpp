class Solution {
public:
    int leastInterval(vector<char>& tasks, int n) {
        int counts[26] = {0};
        for (char task : tasks) {
            counts[task - 'A']++;
        }
        priority_queue<int> heap; // max-heap of copies left per letter
        for (int count : counts) {
            if (count > 0) {
                heap.push(count);
            }
        }
        int time = 0;
        while (!heap.empty()) {
            vector<int> leftovers;
            int ran = 0;
            // One round: up to n + 1 different letters, most copies first.
            for (int slot = 0; slot <= n && !heap.empty(); slot++) {
                int count = heap.top();
                heap.pop();
                ran++;
                if (count > 1) {
                    leftovers.push_back(count - 1);
                }
            }
            for (int count : leftovers) {
                heap.push(count);
            }
            // A full round costs n + 1 slots (idle included); the last one only what ran.
            time += heap.empty() ? ran : n + 1;
        }
        return time;
    }
};
