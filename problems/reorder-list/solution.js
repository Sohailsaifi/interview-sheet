/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in place instead.
 */
var reorderList = function (head) {
  if (head === null || head.next === null) {
    return;
  }

  // 1. Find the middle: slow stops at the last node of the first half.
  let slow = head;
  let fast = head;
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // 2. Cut the list there and reverse the second half.
  let second = slow.next;
  slow.next = null;
  let prev = null;
  while (second !== null) {
    const next = second.next;
    second.next = prev;
    prev = second;
    second = next;
  }

  // 3. Merge: one node from the front half, then one from the reversed back half.
  let first = head;
  second = prev;
  while (second !== null) {
    const firstNext = first.next;
    const secondNext = second.next;
    first.next = second;
    second.next = firstNext;
    first = firstNext;
    second = secondNext;
  }
};
