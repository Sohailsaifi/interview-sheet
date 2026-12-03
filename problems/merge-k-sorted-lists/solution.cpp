class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        // priority_queue keeps the "largest" on top, so ordering by > gives a min-heap.
        auto byValue = [](ListNode* a, ListNode* b) { return a->val > b->val; };
        priority_queue<ListNode*, vector<ListNode*>, decltype(byValue)> heap(byValue);
        for (ListNode* head : lists) {
            if (head != nullptr) {
                heap.push(head);
            }
        }
        ListNode dummy;
        ListNode* tail = &dummy;
        while (!heap.empty()) {
            ListNode* node = heap.top(); // smallest front node
            heap.pop();
            tail->next = node;
            tail = node;
            if (node->next != nullptr) {
                heap.push(node->next);
            }
        }
        return dummy.next;
    }
};
