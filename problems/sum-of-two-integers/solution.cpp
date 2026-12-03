class Solution {
public:
    int getSum(int a, int b) {
        // Work on unsigned copies: shifting a negative int left is undefined before C++20.
        unsigned int x = a, y = b;
        while (y != 0) {
            unsigned int carry = (x & y) << 1; // where both bits are 1, a carry moves one place left
            x ^= y; // add each bit without the carry
            y = carry;
        }
        return (int) x;
    }
};
