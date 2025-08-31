/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function(ransomNote, magazine) {
    let ransomLetters = {};

    for (let i = 0; i < ransomNote.length; i++) {
        if (ransomLetters[ransomNote[i]] === undefined) {
            ransomLetters[ransomNote[i]] = 1;
        } else {
            ransomLetters[ransomNote[i]] += 1;
        }
    }

    for (let i = 0; i < magazine.length; i++) {
        if (ransomLetters[magazine[i]] !== undefined) {
            ransomLetters[magazine[i]] -= 1;
        }
    }

    let valid = true;
    for(element in ransomLetters) {
        if (ransomLetters[element] > 0) {
            valid = false;
        }
    }

    return valid;
};