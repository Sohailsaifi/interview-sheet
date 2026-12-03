class Solution:
    def countBits(self, n: int) -> List[int]:
        # i has the same 1 bits as i >> 1 (i with its last bit dropped), plus its last bit
        bits = [0] * (n + 1)
        for i in range(1, n + 1):
            bits[i] = bits[i >> 1] + (i & 1)
        return bits
