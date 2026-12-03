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
 * @param {number[][]} grid
 * @return {number}
 */
var swimInWater = function (grid) {
  const n = grid.length;
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // best[r][c] = earliest time found so far at which you can stand on (r, c)
  const best = Array.from({ length: n }, () => new Array(n).fill(Infinity));
  best[0][0] = grid[0][0];
  const heap = new MinHeap(); // [time, row, col], smallest time first
  heap.push([grid[0][0], 0, 0]);
  while (heap.size > 0) {
    const [t, r, c] = heap.pop();
    if (r === n - 1 && c === n - 1) {
      return t;
    }
    if (t > best[r][c]) {
      continue; // an old entry; this cell was reached earlier
    }
    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
        // you must wait until the water covers the higher of the two
        const newTime = Math.max(t, grid[nr][nc]);
        if (newTime < best[nr][nc]) {
          best[nr][nc] = newTime;
          heap.push([newTime, nr, nc]);
        }
      }
    }
  }
  return -1;
};
