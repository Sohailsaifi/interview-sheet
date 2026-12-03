// A small binary min-heap of arrays, ordered by their first element.
class MinHeap {
  constructor() {
    this.items = [];
  }

  get size() {
    return this.items.length;
  }

  push(item) {
    const a = this.items;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (a[parent][0] <= a[i][0]) {
        break;
      }
      [a[parent], a[i]] = [a[i], a[parent]];
      i = parent;
    }
  }

  pop() {
    const a = this.items;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      while (true) {
        const left = 2 * i + 1;
        const right = left + 1;
        let smallest = i;
        if (left < a.length && a[left][0] < a[smallest][0]) {
          smallest = left;
        }
        if (right < a.length && a[right][0] < a[smallest][0]) {
          smallest = right;
        }
        if (smallest === i) {
          break;
        }
        [a[smallest], a[i]] = [a[i], a[smallest]];
        i = smallest;
      }
    }
    return top;
  }
}

/**
 * @param {number[][]} heights
 * @return {number}
 */
var minimumEffortPath = function (heights) {
  const rows = heights.length;
  const cols = heights[0].length;
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // effort[r][c] = smallest effort of any route found so far to (r, c)
  const effort = Array.from({ length: rows }, () => new Array(cols).fill(Infinity));
  effort[0][0] = 0;
  const heap = new MinHeap(); // [effort, row, col], smallest effort first
  heap.push([0, 0, 0]);
  while (heap.size > 0) {
    const [e, r, c] = heap.pop();
    if (r === rows - 1 && c === cols - 1) {
      return e;
    }
    if (e > effort[r][c]) {
      continue; // an old entry; this cell was reached with less effort
    }
    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        // a route's effort is its biggest step, so combine with max, not +
        const newEffort = Math.max(e, Math.abs(heights[nr][nc] - heights[r][c]));
        if (newEffort < effort[nr][nc]) {
          effort[nr][nc] = newEffort;
          heap.push([newEffort, nr, nc]);
        }
      }
    }
  }
  return 0;
};
