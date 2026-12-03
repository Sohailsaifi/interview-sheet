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
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function (nums, k) {
  const counts = new Map();
  for (const num of nums) {
    counts.set(num, (counts.get(num) || 0) + 1);
  }
  const heap = new Heap((a, b) => a[0] - b[0]); // min-heap of [count, value], at most k pairs
  for (const [value, count] of counts) {
    heap.push([count, value]);
    if (heap.size() > k) {
      heap.pop(); // drop the least frequent
    }
  }
  return heap.items.map(([, value]) => value);
};
