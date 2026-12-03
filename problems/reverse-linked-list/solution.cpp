class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr != nullptr) {
            ListNode* next = curr->next; // save the rest of the list
            curr->next = prev;           // flip the link
            prev = curr;
            curr = next;
        }
        return prev;
    }
};
