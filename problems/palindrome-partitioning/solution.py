class Solution:
    def partition(self, s: str) -> List[List[str]]:
        result = []
        current = []

        def is_palindrome(lo: int, hi: int) -> bool:
            while lo < hi:
                if s[lo] != s[hi]:
                    return False
                lo += 1
                hi -= 1
            return True

        def backtrack(start: int) -> None:
            if start == len(s):
                result.append(current.copy())
                return
            for end in range(start, len(s)):
                if is_palindrome(start, end):  # only cut off palindromic pieces
                    current.append(s[start:end + 1])
                    backtrack(end + 1)
                    current.pop()

        backtrack(0)
        return result
