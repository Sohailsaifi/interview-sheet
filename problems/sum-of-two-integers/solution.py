class Solution:
    def getSum(self, a: int, b: int) -> int:
        MASK = 0xFFFFFFFF  # Python ints never overflow, so keep 32 bits by hand
        a &= MASK
        b &= MASK
        while b:
            carry = ((a & b) << 1) & MASK  # where both bits are 1, a carry moves one place left
            a ^= b  # add each bit without the carry
            b = carry
        # a now holds the 32-bit pattern of the sum; patterns above 0x7FFFFFFF are negative
        return a if a <= 0x7FFFFFFF else ~(a ^ MASK)
