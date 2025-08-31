/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function (nums) {
    let left = 0;
    let right = nums.length - 1;
    let squares = new Array(nums.length);

    while (left <= right) {
        let index = right - left;
        if (Math.abs(nums[left]) >= Math.abs(nums[right])) {
            squares[index] = nums[left] * nums[left];
            left++;
        }
        else {
            squares[index] = nums[right] * nums[right];
            right--;
        }
    }
    return squares;
};