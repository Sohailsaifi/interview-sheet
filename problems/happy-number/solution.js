/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function (n) {
  const nextNumber = (x) => {
    let total = 0;
    while (x > 0) {
      const digit = x % 10;
      total += digit * digit;
      x = Math.floor(x / 10);
    }
    return total;
  };

  let slow = n;
  let fast = nextNumber(n);
  while (fast !== 1 && slow !== fast) {
    slow = nextNumber(slow);             // one step
    fast = nextNumber(nextNumber(fast)); // two steps
  }
  return fast === 1;
};
