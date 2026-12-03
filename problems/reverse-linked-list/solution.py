class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev = None
        curr = head
        while curr:
            nxt = curr.next   # save the rest of the list
            curr.next = prev  # flip the link
            prev = curr
            curr = nxt
        return prev
