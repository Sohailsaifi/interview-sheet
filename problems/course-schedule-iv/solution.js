/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var checkIfPrerequisite = function (numCourses, prerequisites, queries) {
  const n = numCourses;
  const unlocks = Array.from({ length: n }, () => []); // course -> courses that need it first
  const indegree = new Array(n).fill(0);
  for (const [before, after] of prerequisites) {
    unlocks[before].push(after);
    indegree[after]++;
  }

  const isPre = Array.from({ length: n }, () => new Array(n).fill(false)); // isPre[a][b]: a must come before b
  const ready = [];
  for (let c = 0; c < n; c++) {
    if (indegree[c] === 0) {
      ready.push(c);
    }
  }
  for (let head = 0; head < ready.length; head++) {
    const course = ready[head]; // all of its prerequisites are already in the table
    for (const next of unlocks[course]) {
      isPre[course][next] = true;
      for (let earlier = 0; earlier < n; earlier++) {
        if (isPre[earlier][course]) {
          isPre[earlier][next] = true; // a prerequisite of course is one of next too
        }
      }
      indegree[next]--;
      if (indegree[next] === 0) {
        ready.push(next);
      }
    }
  }

  return queries.map(([u, v]) => isPre[u][v]);
};
