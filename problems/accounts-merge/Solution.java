class Solution {
    private int[] parent;
    private int[] groupSize;

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]; // path halving: point to the grandparent
            x = parent[x];
        }
        return x;
    }

    private void union(int x, int y) {
        int a = find(x);
        int b = find(y);
        if (a == b) {
            return;
        }
        if (groupSize[a] < groupSize[b]) {
            int t = a;
            a = b;
            b = t;
        }
        parent[b] = a; // hang the smaller group under the larger one
        groupSize[a] += groupSize[b];
    }

    public List<List<String>> accountsMerge(List<List<String>> accounts) {
        int n = accounts.size();
        parent = new int[n];
        groupSize = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i; // every account starts as its own group
            groupSize[i] = 1;
        }

        Map<String, Integer> owner = new HashMap<>(); // email -> first account that listed it
        for (int i = 0; i < n; i++) {
            List<String> account = accounts.get(i);
            for (int k = 1; k < account.size(); k++) {
                String email = account.get(k);
                Integer first = owner.get(email);
                if (first != null) {
                    union(i, first); // a shared email means the same person
                } else {
                    owner.put(email, i);
                }
            }
        }

        Map<Integer, List<String>> emailsOf = new HashMap<>(); // group root -> all emails of that person
        for (Map.Entry<String, Integer> entry : owner.entrySet()) {
            emailsOf.computeIfAbsent(find(entry.getValue()), root -> new ArrayList<>()).add(entry.getKey());
        }
        List<List<String>> result = new ArrayList<>();
        for (Map.Entry<Integer, List<String>> entry : emailsOf.entrySet()) {
            List<String> emails = entry.getValue();
            Collections.sort(emails);
            List<String> merged = new ArrayList<>();
            merged.add(accounts.get(entry.getKey()).get(0)); // the name comes first
            merged.addAll(emails);
            result.add(merged);
        }
        return result;
    }
}
