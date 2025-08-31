/**
 * @param {number[]} nums
 * @return {number[]}
 */
var runningSum = function(nums) {
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
        const element = nums[i];
        sum += element;
        nums[i] = sum;
    }
    return nums;
};