/**
 * @param {string[]} equations
 * @return {boolean}
 */
var equationsPossible = function (equations) {
  const parent = Array.from({ length: 26 }, (_, i) => i); // one group per letter
  const letter = (ch) => ch.charCodeAt(0) - 97; // "a" is 97

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving: point to the grandparent
      x = parent[x];
    }
    return x;
  };

  for (const eq of equations) {
    if (eq[1] === "=") { // "a==b": both letters must hold the same value
      parent[find(letter(eq[0]))] = find(letter(eq[3]));
    }
  }
  for (const eq of equations) {
    if (eq[1] === "!" && find(letter(eq[0])) === find(letter(eq[3]))) {
      return false; // "a!=b", but a and b were forced into one group
    }
  }
  return true;
};
