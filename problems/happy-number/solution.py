class Solution:
    def isHappy(self, n: int) -> bool:
        def next_number(x: int) -> int:
            total = 0
            while x > 0:
                x, digit = divmod(x, 10)
                total += digit * digit
            return total

        slow = n
        fast = next_number(n)
        while fast != 1 and slow != fast:
            slow = next_number(slow)               # one step
            fast = next_number(next_number(fast))  # two steps
        return fast == 1
