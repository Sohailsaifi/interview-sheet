class MedianFinder {
    priority_queue<int> low;                             // smaller half, largest on top
    priority_queue<int, vector<int>, greater<int>> high; // larger half, smallest on top

public:
    MedianFinder() {
    }

    void addNum(int num) {
        // Pass the number through low, so everything in low stays <= everything in high.
        low.push(num);
        high.push(low.top());
        low.pop();
        // Keep low the same size as high, or one larger.
        if (high.size() > low.size()) {
            low.push(high.top());
            high.pop();
        }
    }

    double findMedian() {
        if (low.size() > high.size()) {
            return low.top();
        }
        return (low.top() + high.top()) / 2.0;
    }
};
