class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> result = new ArrayList<>();
        int start = newInterval[0];
        int end = newInterval[1];
        int i = 0;
        int n = intervals.length;

        // 1. Intervals that end before the new one starts.
        while (i < n && intervals[i][1] < start) {
            result.add(intervals[i]);
            i++;
        }

        // 2. Intervals that overlap (or touch) the new one: fold them in.
        while (i < n && intervals[i][0] <= end) {
            start = Math.min(start, intervals[i][0]);
            end = Math.max(end, intervals[i][1]);
            i++;
        }
        result.add(new int[] {start, end});

        // 3. Intervals that start after it ends.
        while (i < n) {
            result.add(intervals[i]);
            i++;
        }
        return result.toArray(new int[0][]);
    }
}
