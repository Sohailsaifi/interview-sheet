/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var getSum = function (a, b) {
  // JavaScript bitwise operators work on 32-bit integers, so negatives behave as in Java
  while (b !== 0) {
    const carry = (a & b) << 1; // where both bits are 1, a carry moves one place left
    a ^= b; // add each bit without the carry
    b = carry;
  }
  return a;
};
