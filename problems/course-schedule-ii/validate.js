// Many orders can be correct, so this checks the answer instead of comparing it.
// args = [numCourses, prerequisites]; each pair [a, b] means b must come before a.
module.exports = function (args, output) {
  const [numCourses, prerequisites] = args;
  if (!Array.isArray(output)) return "the answer should be a list of course numbers";

  // Is any order possible? Count how many courses Kahn's algorithm can take.
  const indegree = new Array(numCourses).fill(0);
  const unlocks = Array.from({ length: numCourses }, () => []);
  for (const [a, b] of prerequisites) {
    unlocks[b].push(a);
    indegree[a]++;
  }
  const ready = [];
  for (let c = 0; c < numCourses; c++) if (indegree[c] === 0) ready.push(c);
  for (let k = 0; k < ready.length; k++) {
    for (const a of unlocks[ready[k]]) if (--indegree[a] === 0) ready.push(a);
  }
  if (ready.length < numCourses) {
    return output.length === 0 ? true : `the prerequisites contain a cycle, so the answer should be [], got ${output.length} courses`;
  }

  if (output.length !== numCourses) return `expected all ${numCourses} courses, got ${output.length}`;
  const position = new Array(numCourses).fill(-1);
  for (let i = 0; i < output.length; i++) {
    const c = output[i];
    if (!Number.isInteger(c) || c < 0 || c >= numCourses) return `${JSON.stringify(c)} is not a course number (0 to ${numCourses - 1})`;
    if (position[c] !== -1) return `course ${c} appears twice`;
    position[c] = i;
  }
  for (const [a, b] of prerequisites) {
    if (position[b] > position[a]) return `course ${b} must come before course ${a}, but it comes after it`;
  }
  return true;
};
