/**
 * @param {string[][]} accounts
 * @return {string[][]}
 */
var accountsMerge = function (accounts) {
  const n = accounts.length;
  const parent = Array.from({ length: n }, (_, i) => i); // every account starts as its own group
  const groupSize = new Array(n).fill(1);

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving: point to the grandparent
      x = parent[x];
    }
    return x;
  };

  const union = (x, y) => {
    let a = find(x);
    let b = find(y);
    if (a === b) {
      return;
    }
    if (groupSize[a] < groupSize[b]) {
      [a, b] = [b, a];
    }
    parent[b] = a; // hang the smaller group under the larger one
    groupSize[a] += groupSize[b];
  };

  const owner = new Map(); // email -> first account that listed it
  accounts.forEach((account, i) => {
    for (const email of account.slice(1)) {
      if (owner.has(email)) {
        union(i, owner.get(email)); // a shared email means the same person
      } else {
        owner.set(email, i);
      }
    }
  });

  const emailsOf = new Map(); // group root -> all emails of that person
  for (const [email, i] of owner) {
    const root = find(i);
    if (!emailsOf.has(root)) {
      emailsOf.set(root, []);
    }
    emailsOf.get(root).push(email);
  }
  const result = [];
  for (const [root, emails] of emailsOf) {
    emails.sort(); // default sort compares strings, which is what we want here
    result.push([accounts[root][0], ...emails]); // the name comes first
  }
  return result;
};
