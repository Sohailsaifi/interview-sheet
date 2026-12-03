// Several substrings can tie for the longest palindrome, and any one of them is accepted.
module.exports = function (args, output, test) {
  const s = args[0];
  if (typeof output !== "string") {
    return "expected a string";
  }
  if (!s.includes(output)) {
    return `"${output}" is not a substring of s`;
  }
  if (output !== output.split("").reverse().join("")) {
    return `"${output}" is not a palindrome`;
  }
  if (output.length !== test.expected.length) {
    return `"${output}" has length ${output.length}, but the longest palindrome has length ${test.expected.length}`;
  }
  return true;
};
