/**
 * @param {number[]} nums
 * @return {number}
 */
var findDuplicate = function (nums) {
  // Index i links to index nums[i]; the duplicate is where the cycle starts.
  let slow = 0;
  let fast = 0;
  do {
    slow = nums[slow];       // one link
    fast = nums[nums[fast]]; // two links
  } while (slow !== fast);

  let finder = 0;
  while (finder !== slow) {
    finder = nums[finder];
    slow = nums[slow];
  }
  return finder;
};
