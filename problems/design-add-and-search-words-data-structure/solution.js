class TrieNode {
  constructor() {
    this.children = new Map(); // letter -> TrieNode
    this.isWord = false; // true when a word ends at this node
  }
}

class WordDictionary {
  constructor() {
    this.root = new TrieNode();
  }

  /**
   * @param {string} word
   * @return {void}
   */
  addWord(word) {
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
    return this.match(this.root, word, 0);
  }

  // Can word[i..] be spelled from this node down to the end of a word?
  match(node, word, i) {
    if (i === word.length) {
      return node.isWord;
    }
    const ch = word[i];
    if (ch === ".") {
      // a dot can be any letter, so try every child
      for (const child of node.children.values()) {
        if (this.match(child, word, i + 1)) {
          return true;
        }
      }
      return false;
    }
    const child = node.children.get(ch);
    return child !== undefined && this.match(child, word, i + 1);
  }
}
