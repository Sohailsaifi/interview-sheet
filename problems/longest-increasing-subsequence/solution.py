class Solution:
    def lengthOfLIS(self, nums: List[int]) -> int:
        n = len(nums)
        # length[i] = longest strictly increasing subsequence that ends at nums[i]
        # length[i] = 1 + max(length[j]) over every j < i with nums[j] < nums[i]
        length = [1] * n
        for i in range(n):
            for j in range(i):
                if nums[j] < nums[i] and length[j] + 1 > length[i]:
                    length[i] = length[j] + 1
        return max(length)
