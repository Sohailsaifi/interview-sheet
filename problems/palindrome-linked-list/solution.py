class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool:
        if head is None:
            return True

        # 1. Find the middle: slow stops at the last node of the first half.
        slow = fast = head
        while fast.next and fast.next.next:
            slow = slow.next
            fast = fast.next.next

        # 2. Reverse the second half.
        second = self.reverse(slow.next)

        # 3. Compare the first half with the reversed second half.
        result = True
        first, rest = head, second
        while rest:
            if first.val != rest.val:
                result = False
                break
            first = first.next
            rest = rest.next

        # 4. Reverse the second half back, so the list is unchanged.
        slow.next = self.reverse(second)
        return result

    def reverse(self, node: Optional[ListNode]) -> Optional[ListNode]:
        prev = None
        while node:
            nxt = node.next
            node.next = prev
            prev = node
            node = nxt
        return prev
