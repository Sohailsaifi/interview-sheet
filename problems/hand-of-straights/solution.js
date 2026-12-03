/**
 * @param {number[]} hand
 * @param {number} groupSize
 * @return {boolean}
 */
var isNStraightHand = function (hand, groupSize) {
  if (hand.length % groupSize !== 0) {
    return false;
  }
  const count = new Map(); // card -> copies not yet placed in a group
  for (const card of hand) {
    count.set(card, (count.get(card) || 0) + 1);
  }
  const cards = [...count.keys()].sort((a, b) => a - b);
  for (const card of cards) {
    const need = count.get(card);
    if (need === 0) {
      continue;
    }
    // The smallest card left can only start a group, so `need` groups must
    // start here, and each one needs card, card + 1, ..., card + groupSize - 1.
    for (let next = card; next < card + groupSize; next++) {
      const have = count.get(next) || 0;
      if (have < need) {
        return false;
      }
      count.set(next, have - need);
    }
  }
  return true;
};
