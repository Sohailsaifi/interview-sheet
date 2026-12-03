class TrieNode {
  constructor() {
    this.children = new Map(); // letter -> TrieNode
    this.word = null; // the full word that ends at this node, if any
  }
}

/**
 * @param {character[][]} board
 * @param {string[]} words
 * @return {string[]}
 */
var findWords = function (board, words) {
  const root = new TrieNode();
  for (const w of words) {
    let node = root;
    for (const ch of w) {
      if (!node.children.has(ch)) {
        node.children.set(ch, new TrieNode());
      }
      node = node.children.get(ch);
    }
    node.word = w;
  }

  const rows = board.length;
  const cols = board[0].length;
  const found = [];

  const dfs = (r, c, parent) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) {
      return;
    }
    const ch = board[r][c];
    const node = parent.children.get(ch); // undefined for a used cell or a dead-end letter
    if (node === undefined) {
      return;
    }
    if (node.word !== null) {
      found.push(node.word);
      node.word = null; // report each word only once
    }
    board[r][c] = "#"; // mark the cell as used on this path
    dfs(r + 1, c, node);
    dfs(r - 1, c, node);
    dfs(r, c + 1, node);
    dfs(r, c - 1, node);
    board[r][c] = ch; // free the cell again when backtracking
    if (node.children.size === 0 && node.word === null) {
      parent.children.delete(ch); // prune: nothing is left to find below this node
    }
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dfs(r, c, root);
    }
  }
  return found;
};
