class Solution {
    public boolean isNStraightHand(int[] hand, int groupSize) {
        if (hand.length % groupSize != 0) {
            return false;
        }
        Map<Integer, Integer> count = new HashMap<>(); // card -> copies not yet placed in a group
        for (int card : hand) {
            count.merge(card, 1, Integer::sum);
        }
        List<Integer> cards = new ArrayList<>(count.keySet());
        Collections.sort(cards);
        for (int card : cards) {
            int need = count.get(card);
            if (need == 0) {
                continue;
            }
            // The smallest card left can only start a group, so `need` groups must
            // start here, and each one needs card, card + 1, ..., card + groupSize - 1.
            for (int next = card; next < card + groupSize; next++) {
                int have = count.getOrDefault(next, 0);
                if (have < need) {
                    return false;
                }
                count.put(next, have - need);
            }
        }
        return true;
    }
}
