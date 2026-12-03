class Solution {
public:
    bool isNStraightHand(vector<int>& hand, int groupSize) {
        if (hand.size() % groupSize != 0) {
            return false;
        }
        map<int, int> count; // card -> copies not yet placed in a group, smallest card first
        for (int card : hand) {
            count[card]++;
        }
        for (auto& [card, copies] : count) {
            int need = copies;
            if (need == 0) {
                continue;
            }
            // The smallest card left can only start a group, so `need` groups must
            // start here, and each one needs card, card + 1, ..., card + groupSize - 1.
            for (int next = card; next < card + groupSize; next++) {
                auto it = count.find(next);
                if (it == count.end() || it->second < need) {
                    return false;
                }
                it->second -= need;
            }
        }
        return true;
    }
};
