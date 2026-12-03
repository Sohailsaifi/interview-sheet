class Solution {
    public boolean isValid(String s) {
        Map<Character, Character> partner = Map.of(')', '(', ']', '[', '}', '{'); // closer -> opener
        Deque<Character> stack = new ArrayDeque<>();
        for (char ch : s.toCharArray()) {
            if (partner.containsKey(ch)) {
                char opener = partner.get(ch);
                if (stack.isEmpty() || stack.peek() != opener) {
                    return false;
                }
                stack.pop();
            } else {
                stack.push(ch);
            }
        }
        return stack.isEmpty(); // anything left is still open
    }
}
