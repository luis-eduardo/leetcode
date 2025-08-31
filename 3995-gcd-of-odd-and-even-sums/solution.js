/**
 * @param {number} n
 * @return {number}
 */
function gcd(a, b) {
    if (a === 0) {
        return b;
    }
    return gcd(b % a, a);
}

var gcdOfOddEvenSums = function(n) {
    let sumOdd = 0;
        let sumEven = 0;
        for(let i = 0, odd = 1, even = 2; i < n; i++, odd += 2, even += 2) {
            sumOdd += odd;
            sumEven += even;
        }
        return gcd(sumOdd, sumEven);
};