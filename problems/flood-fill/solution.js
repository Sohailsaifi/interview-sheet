/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFill = function (image, sr, sc, color) {
  const old = image[sr][sc];
  if (old === color) {
    return image; // nothing to change, and the fill would never stop
  }

  const fill = (r, c) => {
    if (r < 0 || r >= image.length || c < 0 || c >= image[0].length || image[r][c] !== old) {
      return;
    }
    image[r][c] = color; // painting the pixel also marks it as visited
    fill(r + 1, c);
    fill(r - 1, c);
    fill(r, c + 1);
    fill(r, c - 1);
  };

  fill(sr, sc);
  return image;
};
