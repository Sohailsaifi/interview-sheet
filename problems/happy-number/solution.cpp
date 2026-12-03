class Solution {
public:
    bool isHappy(int n) {
        int slow = n;
        int fast = nextNumber(n);
        while (fast != 1 && slow != fast) {
            slow = nextNumber(slow);             // one step
            fast = nextNumber(nextNumber(fast)); // two steps
        }
        return fast == 1;
    }

private:
    int nextNumber(int x) {
        int total = 0;
        while (x > 0) {
            int digit = x % 10;
            total += digit * digit;
            x /= 10;
        }
        return total;
    }
};
