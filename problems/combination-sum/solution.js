/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function (candidates, target) {
  candidates.sort((a, b) => a - b); // lets the loop stop early once a candidate is too big
  const result = [];
  const current = [];

  const backtrack = (start, remaining) => {
    if (remaining === 0) {
      result.push([...current]);
      return;
    }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) {
        break; // every later candidate is even bigger
      }
      current.push(candidates[i]);
      backtrack(i, remaining - candidates[i]); // i, not i + 1: it may repeat
      current.pop();
    }
  };

  backtrack(0, target);
  return result;
};
