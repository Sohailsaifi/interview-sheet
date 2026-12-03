from collections import deque


class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        unlocks = [[] for _ in range(numCourses)]  # course -> courses that need it first
        indegree = [0] * numCourses                # prerequisites each course still waits for
        for course, before in prerequisites:
            unlocks[before].append(course)
            indegree[course] += 1

        ready = deque(c for c in range(numCourses) if indegree[c] == 0)
        taken = 0
        while ready:
            course = ready.popleft()
            taken += 1
            for dependent in unlocks[course]:
                indegree[dependent] -= 1
                if indegree[dependent] == 0:
                    ready.append(dependent)

        # Courses on a cycle never reach indegree 0, so they are never taken.
        return taken == numCourses
