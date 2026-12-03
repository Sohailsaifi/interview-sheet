// Interview Sheet harness, C++ runtime. run.mjs copies the sections a problem
// needs into its generated driver.cpp (sections start with "//@@ name").
// Everything here comes before the solution, so the solution's own names and
// macros can't break it.

//@@ nodes-list
struct ListNode {
    int val;
    ListNode *next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode *next) : val(x), next(next) {}
};

//@@ nodes-tree
struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
};

//@@ nodes-graph
class Node {
public:
    int val;
    vector<Node*> neighbors;
    Node() {
        val = 0;
        neighbors = vector<Node*>();
    }
    Node(int _val) {
        val = _val;
        neighbors = vector<Node*>();
    }
    Node(int _val, vector<Node*> _neighbors) {
        val = _val;
        neighbors = _neighbors;
    }
};

//@@ core
namespace csh {

struct Bad { std::string msg; };           // the output does not match the declared type
struct HarnessError { std::string msg; };  // broken test data, a harness bug

long g_call = -1;  // design problems: index of the call in progress

struct J {
    enum Kind { NUL, BOOL, NUM, STR, ARR, OBJ };
    Kind k = NUL;
    bool b = false;
    std::string s;                  // number text or string contents
    std::vector<J> a;               // array items
    std::vector<std::string> keys;  // object keys
    std::vector<J> vals;            // object values
    const J& at(size_t i) const {
        if (k != ARR || i >= a.size()) throw HarnessError{"harness: test data has no item " + std::to_string(i)};
        return a[i];
    }
    const J& get(const std::string& key) const {
        for (size_t i = 0; i < keys.size(); i++) {
            if (keys[i] == key) return vals[i];
        }
        throw HarnessError{"harness: test data has no key " + key};
    }
};

class Parser {
public:
    explicit Parser(const std::string& text) : s(text) {}
    J parse() {
        J v = value();
        ws();
        if (i != s.size()) fail();
        return v;
    }

private:
    const std::string& s;
    size_t i = 0;

    [[noreturn]] void fail() const { throw HarnessError{"harness: invalid JSON at offset " + std::to_string(i)}; }
    void ws() {
        while (i < s.size() && (s[i] == ' ' || s[i] == '\t' || s[i] == '\n' || s[i] == '\r')) i++;
    }
    bool word(const char* w) {
        size_t n = std::strlen(w);
        if (s.compare(i, n, w) != 0) return false;
        i += n;
        return true;
    }
    J value() {
        ws();
        if (i >= s.size()) fail();
        J v;
        char c = s[i];
        if (c == '[') {
            v.k = J::ARR;
            i++;
            ws();
            if (i < s.size() && s[i] == ']') {
                i++;
                return v;
            }
            while (true) {
                v.a.push_back(value());
                ws();
                if (i >= s.size()) fail();
                char d = s[i++];
                if (d == ']') return v;
                if (d != ',') fail();
            }
        }
        if (c == '{') {
            v.k = J::OBJ;
            i++;
            ws();
            if (i < s.size() && s[i] == '}') {
                i++;
                return v;
            }
            while (true) {
                ws();
                if (i >= s.size() || s[i] != '"') fail();
                v.keys.push_back(str());
                ws();
                if (i >= s.size() || s[i] != ':') fail();
                i++;
                v.vals.push_back(value());
                ws();
                if (i >= s.size()) fail();
                char d = s[i++];
                if (d == '}') return v;
                if (d != ',') fail();
            }
        }
        if (c == '"') {
            v.k = J::STR;
            v.s = str();
            return v;
        }
        if (word("null")) return v;
        if (word("true")) {
            v.k = J::BOOL;
            v.b = true;
            return v;
        }
        if (word("false")) {
            v.k = J::BOOL;
            return v;
        }
        size_t start = i;
        while (i < s.size() && (std::isdigit((unsigned char) s[i]) || s[i] == '-' || s[i] == '+' || s[i] == '.' || s[i] == 'e' || s[i] == 'E')) i++;
        if (start == i) fail();
        v.k = J::NUM;
        v.s = s.substr(start, i - start);
        return v;
    }
    static void utf8(std::string& out, unsigned cp) {
        if (cp < 0x80) {
            out += (char) cp;
        } else if (cp < 0x800) {
            out += (char) (0xC0 | (cp >> 6));
            out += (char) (0x80 | (cp & 0x3F));
        } else if (cp < 0x10000) {
            out += (char) (0xE0 | (cp >> 12));
            out += (char) (0x80 | ((cp >> 6) & 0x3F));
            out += (char) (0x80 | (cp & 0x3F));
        } else {
            out += (char) (0xF0 | (cp >> 18));
            out += (char) (0x80 | ((cp >> 12) & 0x3F));
            out += (char) (0x80 | ((cp >> 6) & 0x3F));
            out += (char) (0x80 | (cp & 0x3F));
        }
    }
    unsigned hex4() {
        if (i + 4 > s.size()) fail();
        unsigned cp = 0;
        for (int k = 0; k < 4; k++) {
            char h = s[i++];
            cp <<= 4;
            if (h >= '0' && h <= '9') cp |= (unsigned) (h - '0');
            else if (h >= 'a' && h <= 'f') cp |= (unsigned) (h - 'a' + 10);
            else if (h >= 'A' && h <= 'F') cp |= (unsigned) (h - 'A' + 10);
            else fail();
        }
        return cp;
    }
    std::string str() {
        i++;  // the opening quote
        std::string out;
        while (true) {
            if (i >= s.size()) fail();
            char c = s[i++];
            if (c == '"') return out;
            if (c != '\\') {
                out += c;
                continue;
            }
            if (i >= s.size()) fail();
            char e = s[i++];
            switch (e) {
                case '"': out += '"'; break;
                case '\\': out += '\\'; break;
                case '/': out += '/'; break;
                case 'b': out += '\b'; break;
                case 'f': out += '\f'; break;
                case 'n': out += '\n'; break;
                case 'r': out += '\r'; break;
                case 't': out += '\t'; break;
                case 'u': {
                    unsigned cp = hex4();
                    if (cp >= 0xD800 && cp < 0xDC00 && i + 6 <= s.size() && s[i] == '\\' && s[i + 1] == 'u') {
                        i += 2;
                        unsigned low = hex4();
                        cp = 0x10000 + ((cp - 0xD800) << 10) + (low - 0xDC00);
                    }
                    utf8(out, cp);
                    break;
                }
                default: fail();
            }
        }
    }
};

inline J parse(const std::string& text) { return Parser(text).parse(); }

inline void quote(std::string& o, const std::string& s) {
    o += '"';
    for (unsigned char c : s) {
        switch (c) {
            case '"': o += "\\\""; break;
            case '\\': o += "\\\\"; break;
            case '\n': o += "\\n"; break;
            case '\r': o += "\\r"; break;
            case '\t': o += "\\t"; break;
            default:
                if (c < 0x20) {
                    char buf[8];
                    std::snprintf(buf, sizeof buf, "\\u%04x", (unsigned) c);
                    o += buf;
                } else {
                    o += (char) c;
                }
        }
    }
    o += '"';
}

inline void emit(long t, const char* status, double ms, const std::string& payload) {
    char head[96];
    std::snprintf(head, sizeof head, "@@cs@@%ld %s %.3f ", t, status, ms);
    std::string line = head;
    line += payload;
    line += '\n';
    std::fwrite(line.data(), 1, line.size(), stdout);
    std::fflush(stdout);
}

inline void emit_error(long t, const char* status, const std::string& msg) {
    std::string body = "{\"msg\":";
    quote(body, msg);
    if (g_call >= 0) body += ",\"call\":" + std::to_string(g_call);
    body += '}';
    emit(t, status, 0, body);
}

inline std::string describe(const std::exception& e) {
    const char* raw = typeid(e).name();
    int status = 0;
    char* nice = abi::__cxa_demangle(raw, nullptr, nullptr, &status);
    std::string name = (status == 0 && nice) ? nice : raw;
    std::free(nice);
    return name + ": " + e.what();
}

inline void need(const J& j, J::Kind k, const char* what) {
    if (j.k != k) throw HarnessError{std::string("harness: test data should be ") + what};
}

inline int cv_int(const J& j) { need(j, J::NUM, "a number"); return (int) std::strtoll(j.s.c_str(), nullptr, 10); }
inline long long cv_long(const J& j) { need(j, J::NUM, "a number"); return std::strtoll(j.s.c_str(), nullptr, 10); }
inline double cv_double(const J& j) { need(j, J::NUM, "a number"); return std::strtod(j.s.c_str(), nullptr); }
inline bool cv_bool(const J& j) { need(j, J::BOOL, "true or false"); return j.b; }
inline std::string cv_string(const J& j) { need(j, J::STR, "a string"); return j.s; }
inline char cv_char(const J& j) { need(j, J::STR, "a string"); return j.s.empty() ? '\0' : j.s[0]; }

inline void sw_int(std::string& o, int v) { o += std::to_string(v); }
inline void sw_long(std::string& o, long long v) { o += std::to_string(v); }
inline void sw_double(std::string& o, double v) {
    if (std::isnan(v)) {
        o += "\"NaN\"";
    } else if (std::isinf(v)) {
        o += v > 0 ? "\"Infinity\"" : "\"-Infinity\"";
    } else {
        char buf[40];
        std::snprintf(buf, sizeof buf, "%.17g", v);
        o += buf;
    }
}
inline void sw_bool(std::string& o, bool v) { o += v ? "true" : "false"; }
inline void sw_string(std::string& o, const std::string& v) { quote(o, v); }
inline void sw_char(std::string& o, char v) { quote(o, std::string(1, v)); }

}  // namespace csh

//@@ list
namespace csh {

inline ListNode* make_list(const J& values, std::vector<ListNode*>& nodes, long pos) {
    need(values, J::ARR, "a list");
    for (const J& x : values.a) nodes.push_back(new ListNode(cv_int(x)));
    for (size_t k = 0; k + 1 < nodes.size(); k++) nodes[k]->next = nodes[k + 1];
    if (!nodes.empty() && pos >= 0) nodes.back()->next = nodes[(size_t) pos];
    return nodes.empty() ? nullptr : nodes[0];
}

inline ListNode* cv_ListNode(const J& j) {
    std::vector<ListNode*> nodes;
    return make_list(j, nodes, -1);
}

inline ListNode* cv_cycle_list(const J& j, std::vector<ListNode*>& nodes) {
    return make_list(j.get("values"), nodes, (long) cv_int(j.get("pos")));
}

inline void sw_ListNode(std::string& o, ListNode* head) {
    std::unordered_set<ListNode*> seen;
    o += '[';
    size_t n = 0;
    for (ListNode* cur = head; cur; cur = cur->next) {
        if (!seen.insert(cur).second) throw Bad{"the list has a cycle (node " + std::to_string(n) + " links back to an earlier node)"};
        if (n++) o += ',';
        sw_int(o, cur->val);
    }
    o += ']';
}

inline void sw_list_ref(std::string& o, ListNode* r, const std::vector<ListNode*>& nodes) {
    if (!r) {
        o += "null";
        return;
    }
    for (size_t k = 0; k < nodes.size(); k++) {
        if (nodes[k] == r) {
            o += std::to_string(k);
            return;
        }
    }
    throw Bad{"returned a node that is not part of the input list (return one of the list's own nodes, or nullptr)"};
}

}  // namespace csh

//@@ tree
namespace csh {

inline TreeNode* make_tree(const J& j, std::vector<TreeNode*>& nodes) {
    need(j, J::ARR, "a list");
    if (j.a.empty()) return nullptr;
    TreeNode* root = new TreeNode(cv_int(j.a[0]));
    nodes.push_back(root);
    std::deque<TreeNode*> queue;
    queue.push_back(root);
    size_t i = 1;
    while (!queue.empty() && i < j.a.size()) {
        TreeNode* node = queue.front();
        queue.pop_front();
        if (i < j.a.size() && j.a[i].k != J::NUL) {
            node->left = new TreeNode(cv_int(j.a[i]));
            nodes.push_back(node->left);
            queue.push_back(node->left);
        }
        i++;
        if (i < j.a.size() && j.a[i].k != J::NUL) {
            node->right = new TreeNode(cv_int(j.a[i]));
            nodes.push_back(node->right);
            queue.push_back(node->right);
        }
        i++;
    }
    return root;
}

inline TreeNode* cv_TreeNode(const J& j) {
    std::vector<TreeNode*> nodes;
    return make_tree(j, nodes);
}

inline TreeNode* tree_ref(const std::vector<TreeNode*>& nodes, const J& j) {
    if (j.k == J::NUL) return nullptr;
    int v = cv_int(j);
    for (TreeNode* n : nodes) {
        if (n->val == v) return n;
    }
    throw HarnessError{"harness: no tree node has the value " + j.s};
}

inline void sw_TreeNode(std::string& o, TreeNode* root) {
    std::vector<TreeNode*> seq;
    if (root) {
        std::unordered_set<TreeNode*> seen;
        seq.push_back(root);
        for (size_t q = 0; q < seq.size(); q++) {
            TreeNode* n = seq[q];
            if (!n) continue;
            if (!seen.insert(n).second) throw Bad{"the tree has a cycle or a node with two parents"};
            seq.push_back(n->left);
            seq.push_back(n->right);
        }
    }
    while (!seq.empty() && !seq.back()) seq.pop_back();
    o += '[';
    for (size_t k = 0; k < seq.size(); k++) {
        if (k) o += ',';
        if (seq[k]) sw_int(o, seq[k]->val);
        else o += "null";
    }
    o += ']';
}

inline void sw_tree_ref(std::string& o, TreeNode* r, const std::vector<const std::vector<TreeNode*>*>& trees) {
    if (!r) {
        o += "null";
        return;
    }
    for (const std::vector<TreeNode*>* nodes : trees) {
        for (TreeNode* n : *nodes) {
            if (n == r) {
                sw_int(o, r->val);
                return;
            }
        }
    }
    throw Bad{"returned a node that is not part of the input tree (return one of the tree's own nodes)"};
}

}  // namespace csh

//@@ graph
namespace csh {

inline Node* make_graph(const J& j, std::vector<Node*>& nodes) {
    need(j, J::ARR, "a list");
    for (size_t k = 0; k < j.a.size(); k++) nodes.push_back(new Node((int) k + 1));
    for (size_t k = 0; k < j.a.size(); k++) {
        for (const J& x : j.a[k].a) nodes[k]->neighbors.push_back(nodes[(size_t) (cv_int(x) - 1)]);
    }
    return nodes.empty() ? nullptr : nodes[0];
}

inline void sw_graph(std::string& o, Node* start, const std::vector<Node*>& input) {
    if (!start) {
        o += "[]";
        return;
    }
    std::vector<Node*> order;
    std::unordered_set<Node*> seen;
    order.push_back(start);
    seen.insert(start);
    for (size_t k = 0; k < order.size(); k++) {
        for (Node* nb : order[k]->neighbors) {
            if (!nb) throw Bad{"a neighbors list contains nullptr"};
            if (seen.insert(nb).second) order.push_back(nb);
        }
    }
    std::unordered_set<Node*> inputs(input.begin(), input.end());
    for (Node* x : order) {
        if (inputs.count(x)) throw Bad{"the returned graph reuses node " + std::to_string(x->val) + " from the input; every node must be a new copy"};
    }
    std::vector<Node*> byVal(order.size() + 1, nullptr);
    for (Node* x : order) {
        if (x->val < 1 || x->val > (int) order.size() || byVal[(size_t) x->val]) {
            throw Bad{"the returned graph's node values should be 1 to " + std::to_string(order.size()) + " with no repeats"};
        }
        byVal[(size_t) x->val] = x;
    }
    o += '[';
    for (size_t v = 1; v <= order.size(); v++) {
        if (v > 1) o += ',';
        o += '[';
        for (size_t k = 0; k < byVal[v]->neighbors.size(); k++) {
            if (k) o += ',';
            sw_int(o, byVal[v]->neighbors[k]->val);
        }
        o += ']';
    }
    o += ']';
}

}  // namespace csh
