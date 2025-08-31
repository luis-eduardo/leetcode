/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
var mergeAlternately = function(word1, word2) {
    let p1 = 0;
    let p2 = 0;
    let newStr = '';
    while((p1 + p2) < word1.length + word2.length) {
        if(p1 < word1.length && (p1 >= p2 || p2 === word2.length)) {
            newStr += word1[p1++];
        }
        if(p2 < word2.length && (p2 < p1 || p1 === word1.length)) {
            newStr += word2[p2++];
        }
    }
    return newStr;
};