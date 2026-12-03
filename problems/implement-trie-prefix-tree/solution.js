class TrieNode {
  constructor() {
    this.children = new Map(); // letter -> TrieNode
    this.isWord = false; // true when a word ends at this node
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  /**
   * @param {string} word
   * @return {void}
   */
  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) {
        node.children.set(ch, new TrieNode());
      }
      node = node.children.get(ch);
    }
    node.isWord = true;
  }

  /**
   * @param {string} word
   * @return {boolean}
   */
  search(word) {
    const node = this.walk(word);
    return node !== null && node.isWord;
  }

  /**
   * @param {string} prefix
   * @return {boolean}
   */
  startsWith(prefix) {
    return this.walk(prefix) !== null;
  }

  // Follow text letter by letter; null means the path breaks off.
  walk(text) {
    let node = this.root;
    for (const ch of text) {
      node = node.children.get(ch);
      if (node === undefined) {
        return null;
      }
    }
    return node;
  }
}
