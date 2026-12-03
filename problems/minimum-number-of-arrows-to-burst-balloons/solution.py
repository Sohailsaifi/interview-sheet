class Solution:
    def findMinArrowShots(self, points: List[List[int]]) -> int:
        points.sort(key=lambda p: p[1])  # earliest end first
        arrows = 1
        arrow_x = points[0][1]  # shoot at the end of the balloon that ends first
        for start, end in points[1:]:
            if start > arrow_x:  # this balloon is missed: shoot a new arrow
                arrows += 1
                arrow_x = end
        return arrows
