/**
 * @param {string} s
 * @return {number[]}
 */
var partitionLabels = function (s) {
  const last = new Map(); // last position of each letter
  for (let i = 0; i < s.length; i++) {
    last.set(s[i], i);
  }
  const sizes = [];
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last.get(s[i])); // this part must reach the last copy
    if (i === end) {
      // every letter seen in this part ends here, so it is safe to cut
      sizes.push(end - start + 1);
      start = i + 1;
    }
  }
  return sizes;
};
