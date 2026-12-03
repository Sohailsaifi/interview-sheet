class Solution {
    public ListNode middleNode(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;      // one step
            fast = fast.next.next; // two steps
        }
        return slow;
    }
}
