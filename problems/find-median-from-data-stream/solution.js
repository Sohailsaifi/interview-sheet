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

class MedianFinder {
  constructor() {
    this.low = new Heap((a, b) => b - a); // smaller half, largest on top
    this.high = new Heap((a, b) => a - b); // larger half, smallest on top
  }

  /**
   * @param {number} num
   * @return {void}
   */
  addNum(num) {
    // Pass the number through low, so everything in low stays <= everything in high.
    this.low.push(num);
    this.high.push(this.low.pop());
    // Keep low the same size as high, or one larger.
    if (this.high.size() > this.low.size()) {
      this.low.push(this.high.pop());
    }
  }

  /**
   * @return {number}
   */
  findMedian() {
    if (this.low.size() > this.high.size()) {
      return this.low.peek();
    }
    return (this.low.peek() + this.high.peek()) / 2;
  }
}
