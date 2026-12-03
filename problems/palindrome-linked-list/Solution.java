class Solution {
    public boolean isPalindrome(ListNode head) {
        if (head == null) {
            return true;
        }

        // 1. Find the middle: slow stops at the last node of the first half.
        ListNode slow = head;
        ListNode fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        // 2. Reverse the second half.
        ListNode second = reverse(slow.next);

        // 3. Compare the first half with the reversed second half.
        boolean result = true;
        ListNode first = head;
        ListNode rest = second;
        while (rest != null) {
            if (first.val != rest.val) {
                result = false;
                break;
            }
            first = first.next;
            rest = rest.next;
        }

        // 4. Reverse the second half back, so the list is unchanged.
        slow.next = reverse(second);
        return result;
    }

    private ListNode reverse(ListNode node) {
        ListNode prev = null;
        while (node != null) {
            ListNode next = node.next;
            node.next = prev;
            prev = node;
            node = next;
        }
        return prev;
    }
}
