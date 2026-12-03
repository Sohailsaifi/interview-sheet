class Solution {
    public boolean carPooling(int[][] trips, int capacity) {
        int[][] events = new int[2 * trips.length][]; // {location, change in passengers}
        for (int i = 0; i < trips.length; i++) {
            events[2 * i] = new int[] {trips[i][1], trips[i][0]};
            events[2 * i + 1] = new int[] {trips[i][2], -trips[i][0]};
        }
        // By location; at the same location, drop-offs (negative changes) first.
        Arrays.sort(events, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int inside = 0;
        for (int[] event : events) {
            inside += event[1];
            if (inside > capacity) {
                return false;
            }
        }
        return true;
    }
}
