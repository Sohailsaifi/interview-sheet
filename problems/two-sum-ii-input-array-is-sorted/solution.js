/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (numbers, target) {
  let left = 0;
  let right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) {
      return [left + 1, right + 1]; // positions count from 1
    }
    if (sum < target) {
      left++; // need a bigger sum
    } else {
      right--; // need a smaller sum
    }
  }
  return [];
};
