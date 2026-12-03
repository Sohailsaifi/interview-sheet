/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permute = function (nums) {
  const result = [];
  const current = [];
  const used = new Array(nums.length).fill(false);

  const backtrack = () => {
    if (current.length === nums.length) {
      result.push([...current]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) {
        continue;
      }
      used[i] = true; // choose nums[i] for the next position
      current.push(nums[i]);
      backtrack(); // fill the remaining positions
      current.pop(); // undo the choice
      used[i] = false;
    }
  };

  backtrack();
  return result;
};
