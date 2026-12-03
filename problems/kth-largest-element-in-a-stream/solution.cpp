class KthLargest {
    int k;
    priority_queue<int, vector<int>, greater<int>> heap; // min-heap of the k largest values

public:
    KthLargest(int k, vector<int>& nums) : k(k) {
        for (int num : nums) {
            add(num);
        }
    }

    int add(int val) {
        heap.push(val);
        if ((int) heap.size() > k) {
            heap.pop(); // it can never be the answer again
        }
        return heap.top();
    }
};
