class Solution {
    unordered_map<Node*, Node*> copies; // original node -> its copy

public:
    Node* cloneGraph(Node* node) {
        if (node == nullptr) {
            return nullptr;
        }
        auto it = copies.find(node);
        if (it != copies.end()) {
            return it->second;
        }
        Node* copy = new Node(node->val);
        copies[node] = copy; // save it before the neighbors, so a cycle stops here
        for (Node* neighbor : node->neighbors) {
            copy->neighbors.push_back(cloneGraph(neighbor));
        }
        return copy;
    }
};
