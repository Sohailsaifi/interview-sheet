class LRUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    this.capacity = capacity;
    this.nodes = new Map(); // key -> node
    // Dummy head and tail. The most recently used node sits right after head.
    this.head = { key: 0, value: 0, prev: null, next: null };
    this.tail = { key: 0, value: 0, prev: null, next: null };
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    const node = this.nodes.get(key);
    if (node === undefined) {
      return -1;
    }
    this.remove(node);
    this.addFront(node);
    return node.value;
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  put(key, value) {
    let node = this.nodes.get(key);
    if (node !== undefined) {
      node.value = value;
      this.remove(node);
      this.addFront(node);
      return;
    }
    node = { key, value, prev: null, next: null };
    this.nodes.set(key, node);
    this.addFront(node);
    if (this.nodes.size > this.capacity) {
      const lru = this.tail.prev; // least recently used
      this.remove(lru);
      this.nodes.delete(lru.key);
    }
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  addFront(node) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }
}
