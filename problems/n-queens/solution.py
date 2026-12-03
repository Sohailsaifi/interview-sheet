class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
        result = []
        queen_col = [0] * n                # queen_col[r] is the column of the queen in row r
        col_used = [False] * n
        diag_used = [False] * (2 * n - 1)  # squares on one diagonal share row - col
        anti_used = [False] * (2 * n - 1)  # squares on the other share row + col

        def backtrack(row: int) -> None:
            if row == n:
                result.append(["." * c + "Q" + "." * (n - c - 1) for c in queen_col])
                return
            for c in range(n):
                d, a = row - c + n - 1, row + c
                if col_used[c] or diag_used[d] or anti_used[a]:
                    continue  # attacked by a queen in an earlier row
                col_used[c] = diag_used[d] = anti_used[a] = True
                queen_col[row] = c
                backtrack(row + 1)
                col_used[c] = diag_used[d] = anti_used[a] = False

        backtrack(0)
        return result
