from collections import deque


class Solution:
    def findOrder(self, numCourses: int, prerequisites: List[List[int]]) -> List[int]:
        unlocks = [[] for _ in range(numCourses)]  # course -> courses that need it first
        indegree = [0] * numCourses                # prerequisites each course still waits for
        for course, before in prerequisites:
            unlocks[before].append(course)
            indegree[course] += 1

        ready = deque(c for c in range(numCourses) if indegree[c] == 0)
        order = []
        while ready:
            course = ready.popleft()
            order.append(course)
            for dependent in unlocks[course]:
                indegree[dependent] -= 1
                if indegree[dependent] == 0:
                    ready.append(dependent)

        # Courses on a cycle never reach indegree 0, so they never get taken.
        return order if len(order) == numCourses else []
