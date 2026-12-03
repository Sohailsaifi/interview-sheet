class Solution:
    def generateParenthesis(self, n: int) -> List[str]:
        result = []
        current = []

        def backtrack(opened: int, closed: int) -> None:
            if len(current) == 2 * n:
                result.append("".join(current))
                return
            if opened < n:          # room for another "("
                current.append("(")
                backtrack(opened + 1, closed)
                current.pop()
            if closed < opened:     # a ")" must close an earlier "("
                current.append(")")
                backtrack(opened, closed + 1)
                current.pop()

        backtrack(0, 0)
        return result
