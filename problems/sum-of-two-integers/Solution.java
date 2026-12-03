class Solution {
    public int getSum(int a, int b) {
        while (b != 0) {
            int carry = (a & b) << 1; // where both bits are 1, a carry moves one place left
            a ^= b; // add each bit without the carry
            b = carry;
        }
        return a;
    }
}
