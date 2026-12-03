class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        count = {0: 1}  # prefix sum -> how many times it has appeared
        prefix = 0
        answer = 0
        for num in nums:
            prefix += num
            answer += count.get(prefix - k, 0)
            count[prefix] = count.get(prefix, 0) + 1
        return answer
