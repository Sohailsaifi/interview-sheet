class Solution:
    def decodeString(self, s: str) -> str:
        stack = []  # (text before this group, repeat count)
        parts = []  # the current text, kept as a list of pieces and joined when needed
        num = 0
        for ch in s:
            if ch.isdigit():
                num = num * 10 + int(ch)
            elif ch == "[":
                stack.append((parts, num))
                parts, num = [], 0
            elif ch == "]":
                before, count = stack.pop()
                before.append("".join(parts) * count)
                parts = before
            else:
                parts.append(ch)
        return "".join(parts)
