/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isSubsequence = function(s, t) {
    if(s.length === 0) {
        return true;
    }
    let ans = false;
    let left = 0, right = 0;
    while(right < t.length) {
        if(s[left] === t[right]) {
            left++;
        }
        if(left === s.length) {
            ans = true;
            break;
        }
        right++;
    }
    return ans;
};