class Solution:
    def letterCombinations(self, digits: str) -> List[str]:
        if not digits:
            return []
        keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl",
                "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
        result = []
        current = []

        def backtrack(i: int) -> None:
            if i == len(digits):
                result.append("".join(current))
                return
            for letter in keys[digits[i]]:
                current.append(letter)  # choose a letter for digit i
                backtrack(i + 1)
                current.pop()           # undo it

        backtrack(0)
        return result
