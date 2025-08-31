/**
 * @param {string} s
 * @return {number}
 */
var countGoodSubstrings = function (s) {
  if (s.length < 3) {
    return 0;
  }

  let total = 0;

  for (let left = 0; left < s.length - 2; left++) {
    const isGood =
      s[left] !== s[left + 1] &&
      s[left] !== s[left + 2] &&
      s[left + 1] !== s[left + 2];
    if (isGood) {
      total++;
    }
  }
  return total;
};