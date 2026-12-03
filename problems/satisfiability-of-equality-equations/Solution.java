class Solution {
    private final int[] parent = new int[26]; // one group per letter

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]; // path halving: point to the grandparent
            x = parent[x];
        }
        return x;
    }

    public boolean equationsPossible(String[] equations) {
        for (int i = 0; i < 26; i++) {
            parent[i] = i;
        }
        for (String eq : equations) {
            if (eq.charAt(1) == '=') { // "a==b": both letters must hold the same value
                parent[find(eq.charAt(0) - 'a')] = find(eq.charAt(3) - 'a');
            }
        }
        for (String eq : equations) {
            if (eq.charAt(1) == '!' && find(eq.charAt(0) - 'a') == find(eq.charAt(3) - 'a')) {
                return false; // "a!=b", but a and b were forced into one group
            }
        }
        return true;
    }
}
