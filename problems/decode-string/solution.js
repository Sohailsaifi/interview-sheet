/**
 * @param {string} s
 * @return {string}
 */
var decodeString = function (s) {
  const stack = []; // [text before this group, repeat count]
  let parts = []; // the current text, kept as an array of pieces and joined when needed
  let num = 0;
  for (const ch of s) {
    if (ch >= "0" && ch <= "9") {
      num = num * 10 + Number(ch);
    } else if (ch === "[") {
      stack.push([parts, num]);
      parts = [];
      num = 0;
    } else if (ch === "]") {
      const [before, count] = stack.pop();
      before.push(parts.join("").repeat(count));
      parts = before;
    } else {
      parts.push(ch);
    }
  }
  return parts.join("");
};
