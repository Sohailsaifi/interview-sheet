class Solution {
    public String decodeString(String s) {
        // Two stacks pushed and popped together: the text before each open group and its count.
        Deque<StringBuilder> textStack = new ArrayDeque<>();
        Deque<Integer> countStack = new ArrayDeque<>();
        StringBuilder current = new StringBuilder();
        int num = 0;
        for (char ch : s.toCharArray()) {
            if (Character.isDigit(ch)) {
                num = num * 10 + (ch - '0');
            } else if (ch == '[') {
                textStack.push(current);
                countStack.push(num);
                current = new StringBuilder();
                num = 0;
            } else if (ch == ']') {
                StringBuilder before = textStack.pop();
                int count = countStack.pop();
                String inner = current.toString();
                for (int i = 0; i < count; i++) {
                    before.append(inner);
                }
                current = before;
            } else {
                current.append(ch);
            }
        }
        return current.toString();
    }
}
