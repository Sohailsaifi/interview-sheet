// A small binary heap: compare(a, b) < 0 means a comes out before b.
class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    items.push(value);
    let i = items.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) {
        break;
      }
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items;
    const top = items[0];
    const last = items.pop();
    if (items.length > 0) {
      items[0] = last;
      let i = 0;
      while (true) {
        const left = 2 * i + 1;
        const right = left + 1;
        let first = i;
        if (left < items.length && this.compare(items[left], items[first]) < 0) {
          first = left;
        }
        if (right < items.length && this.compare(items[right], items[first]) < 0) {
          first = right;
        }
        if (first === i) {
          break;
        }
        [items[i], items[first]] = [items[first], items[i]];
        i = first;
      }
    }
    return top;
  }
}

/**
 * @param {character[]} tasks
 * @param {number} n
 * @return {number}
 */
var leastInterval = function (tasks, n) {
  const counts = new Map();
  for (const task of tasks) {
    counts.set(task, (counts.get(task) || 0) + 1);
  }
  const heap = new Heap((a, b) => b - a); // max-heap of copies left per letter
  for (const count of counts.values()) {
    heap.push(count);
  }
  let time = 0;
  while (heap.size() > 0) {
    const leftovers = [];
    let ran = 0;
    // One round: up to n + 1 different letters, most copies first.
    for (let slot = 0; slot <= n && heap.size() > 0; slot++) {
      const count = heap.pop();
      ran++;
      if (count > 1) {
        leftovers.push(count - 1);
      }
    }
    for (const count of leftovers) {
      heap.push(count);
    }
    // A full round costs n + 1 slots (idle included); the last one only what ran.
    time += heap.size() > 0 ? n + 1 : ran;
  }
  return time;
};
