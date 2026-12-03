class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int total = 0;
        int tank = 0;
        int start = 0;
        for (int i = 0; i < (int) gas.size(); i++) {
            total += gas[i] - cost[i];
            tank += gas[i] - cost[i];
            if (tank < 0) {
                // starting anywhere from `start` to i runs dry here too, so try i + 1
                start = i + 1;
                tank = 0;
            }
        }
        return total < 0 ? -1 : start; // not enough fuel in total, whatever the start
    }
};
