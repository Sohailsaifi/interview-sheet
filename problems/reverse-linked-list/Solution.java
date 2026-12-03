class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode next = curr.next; // save the rest of the list
            curr.next = prev;          // flip the link
            prev = curr;
            curr = next;
        }
        return prev;
    }
}
