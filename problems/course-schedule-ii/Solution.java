class Solution {
    public int[] findOrder(int numCourses, int[][] prerequisites) {
        List<List<Integer>> unlocks = new ArrayList<>(); // course -> courses that need it first
        for (int c = 0; c < numCourses; c++) {
            unlocks.add(new ArrayList<>());
        }
        int[] indegree = new int[numCourses]; // prerequisites each course still waits for
        for (int[] pair : prerequisites) {
            unlocks.get(pair[1]).add(pair[0]);
            indegree[pair[0]]++;
        }

        Deque<Integer> ready = new ArrayDeque<>();
        for (int c = 0; c < numCourses; c++) {
            if (indegree[c] == 0) {
                ready.offer(c);
            }
        }
        int[] order = new int[numCourses];
        int taken = 0;
        while (!ready.isEmpty()) {
            int course = ready.poll();
            order[taken++] = course;
            for (int dependent : unlocks.get(course)) {
                if (--indegree[dependent] == 0) {
                    ready.offer(dependent);
                }
            }
        }

        // Courses on a cycle never reach indegree 0, so they never get taken.
        return taken == numCourses ? order : new int[0];
    }
}
