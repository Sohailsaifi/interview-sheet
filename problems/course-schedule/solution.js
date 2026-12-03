/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function (numCourses, prerequisites) {
  const unlocks = Array.from({ length: numCourses }, () => []); // course -> courses that need it first
  const indegree = new Array(numCourses).fill(0); // prerequisites each course still waits for
  for (const [course, before] of prerequisites) {
    unlocks[before].push(course);
    indegree[course]++;
  }

  // The queue is read with an index, which avoids shift() (O(n) per call).
  const ready = [];
  for (let c = 0; c < numCourses; c++) {
    if (indegree[c] === 0) {
      ready.push(c);
    }
  }
  for (let next = 0; next < ready.length; next++) {
    for (const dependent of unlocks[ready[next]]) {
      indegree[dependent]--;
      if (indegree[dependent] === 0) {
        ready.push(dependent);
      }
    }
  }

  // Courses on a cycle never reach indegree 0, so they are never taken.
  return ready.length === numCourses;
};
