/**
 * @param {number[]} gas
 * @param {number[]} cost
 * @return {number}
 */
var canCompleteCircuit = function (gas, cost) {
  let total = 0;
  let tank = 0;
  let start = 0;
  for (let i = 0; i < gas.length; i++) {
    total += gas[i] - cost[i];
    tank += gas[i] - cost[i];
    if (tank < 0) {
      // starting anywhere from `start` to i runs dry here too, so try i + 1
      start = i + 1;
      tank = 0;
    }
  }
  return total < 0 ? -1 : start; // not enough fuel in total, whatever the start
};
