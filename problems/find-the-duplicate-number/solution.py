class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        # Index i links to index nums[i]; the duplicate is where the cycle starts.
        slow = fast = 0
        while True:
            slow = nums[slow]        # one link
            fast = nums[nums[fast]]  # two links
            if slow == fast:
                break

        finder = 0
        while finder != slow:
            finder = nums[finder]
            slow = nums[slow]
        return finder
