/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function (head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next; // one step
    fast = fast.next.next; // two steps
    if (slow === fast) {
      return true;
    }
  }
  return false;
};
