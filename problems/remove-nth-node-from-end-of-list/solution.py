class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        fast = slow = dummy
        for _ in range(n):
            fast = fast.next  # fast is now n nodes ahead of slow
        while fast.next:
            fast = fast.next
            slow = slow.next
        slow.next = slow.next.next  # slow sits just before the node to remove
        return dummy.next
