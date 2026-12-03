class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        n = len(heights)
        stack = []  # indexes of bars, heights increasing from bottom to top
        best = 0
        for i in range(n + 1):
            current = heights[i] if i < n else 0  # the extra 0 flushes the stack
            while stack and heights[stack[-1]] > current:
                height = heights[stack.pop()]
                left = stack[-1] if stack else -1  # nearest shorter bar on the left
                best = max(best, height * (i - left - 1))
            stack.append(i)
        return best
