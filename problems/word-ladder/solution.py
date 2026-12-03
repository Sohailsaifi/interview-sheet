from collections import deque


class Solution:
    def ladderLength(self, beginWord: str, endWord: str, wordList: List[str]) -> int:
        words = set(wordList)
        if endWord not in words:
            return 0
        words.discard(beginWord)  # never come back to the start
        queue = deque([beginWord])
        length = 1  # beginWord itself is the first word of the ladder
        while queue:
            for _ in range(len(queue)):  # every word on this level is `length` words from the start
                word = queue.popleft()
                if word == endWord:
                    return length
                for i in range(len(word)):
                    for letter in "abcdefghijklmnopqrstuvwxyz":
                        nxt = word[:i] + letter + word[i + 1:]
                        if nxt in words:
                            words.remove(nxt)  # removing it marks it as visited
                            queue.append(nxt)
            length += 1
        return 0
