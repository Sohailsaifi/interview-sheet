/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function (head) {
  let prev = null;
  let curr = head;
  while (curr !== null) {
    const next = curr.next; // save the rest of the list
    curr.next = prev;       // flip the link
    prev = curr;
    curr = next;
  }
  return prev;
};
