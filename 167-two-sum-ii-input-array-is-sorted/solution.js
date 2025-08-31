/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
    const n = numbers.length;
    let sum;
    let left = 0, right = n - 1;
    while(left < right) {
        sum = numbers[left] + numbers[right];
        if(sum === target) {
            break;
        } else if (sum > target) {
            right--;
        } else {
            left++;
        }
    }
    return [left + 1, right + 1];
};