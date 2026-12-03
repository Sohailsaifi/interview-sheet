class Solution {
    public List<Boolean> checkIfPrerequisite(int numCourses, int[][] prerequisites, int[][] queries) {
        int n = numCourses;
        List<List<Integer>> unlocks = new ArrayList<>(); // course -> courses that need it first
        for (int c = 0; c < n; c++) {
            unlocks.add(new ArrayList<>());
        }
        int[] indegree = new int[n];
        for (int[] pair : prerequisites) {
            unlocks.get(pair[0]).add(pair[1]);
            indegree[pair[1]]++;
        }

        boolean[][] isPre = new boolean[n][n]; // isPre[a][b]: course a must come before course b
        Deque<Integer> ready = new ArrayDeque<>();
        for (int c = 0; c < n; c++) {
            if (indegree[c] == 0) {
                ready.offer(c);
            }
        }
        while (!ready.isEmpty()) {
            int course = ready.poll(); // all of its prerequisites are already in the table
            for (int next : unlocks.get(course)) {
                isPre[course][next] = true;
                for (int earlier = 0; earlier < n; earlier++) {
                    if (isPre[earlier][course]) {
                        isPre[earlier][next] = true; // a prerequisite of course is one of next too
                    }
                }
                if (--indegree[next] == 0) {
                    ready.offer(next);
                }
            }
        }

        List<Boolean> answers = new ArrayList<>();
        for (int[] query : queries) {
            answers.add(isPre[query[0]][query[1]]);
        }
        return answers;
    }
}
