class Solution:
    def floodFill(self, image: List[List[int]], sr: int, sc: int, color: int) -> List[List[int]]:
        old = image[sr][sc]
        if old == color:
            return image  # nothing to change, and the fill would never stop
        rows, cols = len(image), len(image[0])

        def fill(r: int, c: int) -> None:
            if r < 0 or r >= rows or c < 0 or c >= cols or image[r][c] != old:
                return
            image[r][c] = color  # painting the pixel also marks it as visited
            fill(r + 1, c)
            fill(r - 1, c)
            fill(r, c + 1)
            fill(r, c - 1)

        fill(sr, sc)
        return image
