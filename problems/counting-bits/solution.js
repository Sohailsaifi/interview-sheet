/**
 * @param {number} n
 * @return {number[]}
 */
var countBits = function (n) {
  // i has the same 1 bits as i >> 1 (i with its last bit dropped), plus its last bit
  const bits = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    bits[i] = bits[i >> 1] + (i & 1);
  }
  return bits;
};
