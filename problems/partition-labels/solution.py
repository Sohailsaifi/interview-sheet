class Solution:
    def partitionLabels(self, s: str) -> List[int]:
        last = {ch: i for i, ch in enumerate(s)}  # last position of each letter
        sizes = []
        start = end = 0
        for i, ch in enumerate(s):
            end = max(end, last[ch])  # this part must reach the last copy of ch
            if i == end:
                # every letter seen in this part ends here, so it is safe to cut
                sizes.append(end - start + 1)
                start = i + 1
        return sizes
