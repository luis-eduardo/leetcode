/**
 * @param {string} s
 * @return {string}
 */
var longestNiceSubstring = function (s) {
  const n = s.length;
  if (n < 2) {
    return "";
  }

  for (let i = 0; i < n; i++) {
    if (s.indexOf(toggleCase(s[i])) < 0) {
      let s1 = longestNiceSubstring(s.substring(0, i));
      let s2 = longestNiceSubstring(s.substring(i + 1, n));
      return s1.length >= s2.length ? s1 : s2;
    }
  }
  return s;
};

const toggleCase = function (c) {
  return c.toLowerCase() === c ? c.toUpperCase() : c.toLowerCase();
};