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
 * @param {number[][]} times
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var networkDelayTime = function (times, n, k) {
  const graph = Array.from({ length: n + 1 }, () => []); // graph[u] = list of [v, w]
  for (const [u, v, w] of times) {
    graph[u].push([v, w]);
  }

  const dist = new Array(n + 1).fill(Infinity);
  dist[k] = 0;
  const heap = new MinHeap(); // [time, node], smallest time first
  heap.push([0, k]);
  while (heap.size > 0) {
    const [d, u] = heap.pop();
    if (d > dist[u]) {
      continue; // an old entry; u was already reached faster
    }
    for (const [v, w] of graph[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        heap.push([dist[v], v]);
      }
    }
  }

  const slowest = Math.max(...dist.slice(1));
  return slowest === Infinity ? -1 : slowest;
};
