/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function (nums1, nums2) {
  const nextGreater = new Map(); // value -> first larger value to its right
  const stack = []; // values still waiting, decreasing from bottom to top
  for (const x of nums2) {
    while (stack.length > 0 && stack[stack.length - 1] < x) {
      nextGreater.set(stack.pop(), x);
    }
    stack.push(x);
  }
  return nums1.map((x) => (nextGreater.has(x) ? nextGreater.get(x) : -1));
};
