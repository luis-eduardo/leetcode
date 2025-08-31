/**
 * @param {number[]} code
 * @param {number} k
 * @return {number[]}
 */
var decrypt = function(code, k) {
    const n = code.length;
    let ans = new Array(n);
    if (k === 0) {
        return _.fill(ans, 0);
    }
    let sum = 0;
    //init
    let left = k > 0 ? 1 : (n + k);//k is (-)
    let right = k > 0 ? k : n - 1;
    for(let i = left; i <= right; i++) {
        sum += code[i];
    }
    ans[0] = sum;

    //slide
    for(let i = 1; i < n; i++, left++, right++) {
        sum += code[(right + 1) % n];
        sum -= code[left % n];
        ans[i] = sum;
    }
    return ans;
};