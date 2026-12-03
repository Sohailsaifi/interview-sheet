/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsets = function (nums) {
  const result = [];
  const current = [];

  const backtrack = (start) => {
    result.push([...current]); // every partial subset is an answer
    for (let i = start; i < nums.length; i++) {
      current.push(nums[i]); // choose nums[i]
      backtrack(i + 1); // explore with later numbers only
      current.pop(); // undo the choice
    }
  };

  backtrack(0);
  return result;
};
