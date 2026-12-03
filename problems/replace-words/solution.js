class TrieNode {
  constructor() {
    this.children = new Map(); // letter -> TrieNode
    this.isRoot = false; // true when a dictionary root ends at this node
  }
}

/**
 * @param {string[]} dictionary
 * @param {string} sentence
 * @return {string}
 */
var replaceWords = function (dictionary, sentence) {
  const trie = new TrieNode();
  for (const root of dictionary) {
    let node = trie;
    for (const ch of root) {
      if (!node.children.has(ch)) {
        node.children.set(ch, new TrieNode());
      }
      node = node.children.get(ch);
    }
    node.isRoot = true;
  }

  const shortestRoot = (word) => {
    let node = trie;
    for (let i = 0; i < word.length; i++) {
      node = node.children.get(word[i]);
      if (node === undefined) {
        return word; // no root is a prefix of this word
      }
      if (node.isRoot) {
        return word.slice(0, i + 1); // the first root you meet is the shortest
      }
    }
    return word;
  };

  return sentence.split(" ").map(shortestRoot).join(" ");
};
