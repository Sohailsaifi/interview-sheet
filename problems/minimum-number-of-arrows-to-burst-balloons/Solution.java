class Solution {
    public int findMinArrowShots(int[][] points) {
        // Integer.compare, not a[1] - b[1], which can overflow.
        Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));
        int arrows = 1;
        int arrowX = points[0][1]; // shoot at the end of the balloon that ends first
        for (int i = 1; i < points.length; i++) {
            if (points[i][0] > arrowX) { // this balloon is missed: shoot a new arrow
                arrows++;
                arrowX = points[i][1];
            }
        }
        return arrows;
    }
}
