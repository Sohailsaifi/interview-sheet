/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {number[]}
 */
var findOrder = function (numCourses, prerequisites) {
  const unlocks = Array.from({ length: numCourses }, () => []); // course -> courses that need it first
  const indegree = new Array(numCourses).fill(0); // prerequisites each course still waits for
  for (const [course, before] of prerequisites) {
    unlocks[before].push(course);
    indegree[course]++;
  }

  // The queue doubles as the answer: courses are taken in the order they join it.
  // Reading it with an index avoids shift(), which is O(n) per call.
  const order = [];
  for (let c = 0; c < numCourses; c++) {
    if (indegree[c] === 0) {
      order.push(c);
    }
  }
  for (let next = 0; next < order.length; next++) {
    for (const dependent of unlocks[order[next]]) {
      indegree[dependent]--;
      if (indegree[dependent] === 0) {
        order.push(dependent);
      }
    }
  }

  // Courses on a cycle never reach indegree 0, so they never get taken.
  return order.length === numCourses ? order : [];
};
