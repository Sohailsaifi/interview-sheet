class MinStack {
  constructor() {
    // Each entry is [value, smallest value from this entry down to the bottom].
    this.stack = [];
  }

  /**
   * @param {number} val
   * @return {void}
   */
  push(val) {
    const n = this.stack.length;
    const currentMin = n === 0 ? val : Math.min(val, this.stack[n - 1][1]);
    this.stack.push([val, currentMin]);
  }

  /**
   * @return {void}
   */
  pop() {
    this.stack.pop();
  }

  /**
   * @return {number}
   */
  top() {
    return this.stack[this.stack.length - 1][0];
  }

  /**
   * @return {number}
   */
  getMin() {
    return this.stack[this.stack.length - 1][1];
  }
}
