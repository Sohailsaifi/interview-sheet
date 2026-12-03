from collections import deque


class Solution:
    def checkIfPrerequisite(self, numCourses: int, prerequisites: List[List[int]], queries: List[List[int]]) -> List[bool]:
        n = numCourses
        unlocks = [[] for _ in range(n)]  # course -> courses that need it first
        indegree = [0] * n
        for before, after in prerequisites:
            unlocks[before].append(after)
            indegree[after] += 1

        is_pre = [[False] * n for _ in range(n)]  # is_pre[a][b]: course a must come before course b
        ready = deque(c for c in range(n) if indegree[c] == 0)
        while ready:
            course = ready.popleft()  # all of its prerequisites are already in the table
            for nxt in unlocks[course]:
                is_pre[course][nxt] = True
                for earlier in range(n):
                    if is_pre[earlier][course]:
                        is_pre[earlier][nxt] = True  # a prerequisite of course is one of nxt too
                indegree[nxt] -= 1
                if indegree[nxt] == 0:
                    ready.append(nxt)

        return [is_pre[u][v] for u, v in queries]
