class Solution:
    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        group_prev = dummy
        while True:
            # Find the k-th node after group_prev; stop if the group is not full.
            kth = group_prev
            for _ in range(k):
                kth = kth.next
                if kth is None:
                    return dummy.next
            group_next = kth.next

            # Reverse the group. Starting prev at group_next makes the group's
            # first node point to group_next once it becomes the last node.
            prev, curr = group_next, group_prev.next
            while curr is not group_next:
                nxt = curr.next
                curr.next = prev
                prev = curr
                curr = nxt

            # Stitch the reversed group in; its old first node is now its last.
            old_first = group_prev.next
            group_prev.next = kth
            group_prev = old_first
