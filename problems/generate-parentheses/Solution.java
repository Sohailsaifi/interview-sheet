class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        backtrack(n, 0, 0, new StringBuilder(), result);
        return result;
    }

    private void backtrack(int n, int opened, int closed, StringBuilder current, List<String> result) {
        if (current.length() == 2 * n) {
            result.add(current.toString());
            return;
        }
        if (opened < n) { // room for another "("
            current.append('(');
            backtrack(n, opened + 1, closed, current, result);
            current.deleteCharAt(current.length() - 1);
        }
        if (closed < opened) { // a ")" must close an earlier "("
            current.append(')');
            backtrack(n, opened, closed + 1, current, result);
            current.deleteCharAt(current.length() - 1);
        }
    }
}
