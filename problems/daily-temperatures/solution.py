class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        answer = [0] * len(temperatures)
        waiting = []  # indexes of days without a warmer day yet
        for i, temp in enumerate(temperatures):
            while waiting and temperatures[waiting[-1]] < temp:
                j = waiting.pop()
                answer[j] = i - j
            waiting.append(i)
        return answer
