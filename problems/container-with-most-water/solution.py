class Solution:
    def maxArea(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        best = 0
        while left < right:
            area = min(height[left], height[right]) * (right - left)
            best = max(best, area)
            # the shorter line can't do better with any closer partner
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return best
