class LRUCache {
    struct Node {
        int key;
        int value;
        Node* prev = nullptr;
        Node* next = nullptr;
        Node(int k, int v) : key(k), value(v) {}
    };

    int capacity;
    unordered_map<int, Node*> nodes; // key -> node
    // Dummy head and tail. The most recently used node sits right after head.
    Node* head = new Node(0, 0);
    Node* tail = new Node(0, 0);

    void remove(Node* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    void addFront(Node* node) {
        node->prev = head;
        node->next = head->next;
        head->next->prev = node;
        head->next = node;
    }

public:
    LRUCache(int capacity) : capacity(capacity) {
        head->next = tail;
        tail->prev = head;
    }

    int get(int key) {
        auto it = nodes.find(key);
        if (it == nodes.end()) {
            return -1;
        }
        Node* node = it->second;
        remove(node);
        addFront(node);
        return node->value;
    }

    void put(int key, int value) {
        auto it = nodes.find(key);
        if (it != nodes.end()) {
            Node* node = it->second;
            node->value = value;
            remove(node);
            addFront(node);
            return;
        }
        Node* node = new Node(key, value);
        nodes[key] = node;
        addFront(node);
        if ((int) nodes.size() > capacity) {
            Node* lru = tail->prev; // least recently used
            remove(lru);
            nodes.erase(lru->key);
            delete lru;
        }
    }
};
