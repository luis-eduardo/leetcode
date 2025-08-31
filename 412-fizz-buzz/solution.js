/**
 * @param {number} n
 * @return {string[]}
 */
var fizzBuzz = function(n) {
    let result = [n + 1];
    for (let i = 0; i < n; i++) {
        let index = i + 1;
        if (index % 3 === 0 && index % 5 === 0) {
            result[i] = 'FizzBuzz';
        } else if (index % 3 === 0) {
            result[i] = 'Fizz';
        } else if (index % 5 === 0) {
            result[i] = 'Buzz'
        } else {
            result[i] = index.toString();
        }
    }
    return result;
};