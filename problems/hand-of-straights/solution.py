from collections import Counter


class Solution:
    def isNStraightHand(self, hand: List[int], groupSize: int) -> bool:
        if len(hand) % groupSize != 0:
            return False
        count = Counter(hand)  # card -> copies not yet placed in a group
        for card in sorted(count):
            need = count[card]
            if need == 0:
                continue
            # The smallest card left can only start a group, so `need` groups must
            # start here, and each one needs card, card + 1, ..., card + groupSize - 1.
            for nxt in range(card, card + groupSize):
                if count[nxt] < need:
                    return False
                count[nxt] -= need
        return True
