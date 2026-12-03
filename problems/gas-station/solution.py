class Solution:
    def canCompleteCircuit(self, gas: List[int], cost: List[int]) -> int:
        if sum(gas) < sum(cost):
            return -1  # not enough fuel in total, whatever the start
        start, tank = 0, 0
        for i in range(len(gas)):
            tank += gas[i] - cost[i]
            if tank < 0:
                # starting anywhere from `start` to i runs dry here too, so try i + 1
                start, tank = i + 1, 0
        return start
