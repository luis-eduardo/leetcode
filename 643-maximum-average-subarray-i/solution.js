/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
    let sum = 0;
    //init
    for(let i = 0; i < k; i++) {
        sum += nums[i];
    }
    console.log(sum);
    let maxAvg = sum / k;
    for(let i = k; i < nums.length; i++) {
        sum += nums[i];
        sum -= nums[i - k];
        maxAvg = Math.max(maxAvg, sum / k);
    }
    return maxAvg
};