/**
 * @param {ListNode} head
 * @return {boolean}
 */
var isPalindrome = function (head) {
  if (head === null) {
    return true;
  }

  const reverse = (node) => {
    let prev = null;
    while (node !== null) {
      const next = node.next;
      node.next = prev;
      prev = node;
      node = next;
    }
    return prev;
  };

  // 1. Find the middle: slow stops at the last node of the first half.
  let slow = head;
  let fast = head;
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // 2. Reverse the second half.
  const second = reverse(slow.next);

  // 3. Compare the first half with the reversed second half.
  let result = true;
  let first = head;
  let rest = second;
  while (rest !== null) {
    if (first.val !== rest.val) {
      result = false;
      break;
    }
    first = first.next;
    rest = rest.next;
  }

  // 4. Reverse the second half back, so the list is unchanged.
  slow.next = reverse(second);
  return result;
};
