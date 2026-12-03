class Solution:
    def trap(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        left_max = right_max = total = 0
        while left < right:
            left_max = max(left_max, height[left])
            right_max = max(right_max, height[right])
            if left_max < right_max:
                # the right side has a taller bar, so left_max sets the level here
                total += left_max - height[left]
                left += 1
            else:
                total += right_max - height[right]
                right -= 1
        return total
