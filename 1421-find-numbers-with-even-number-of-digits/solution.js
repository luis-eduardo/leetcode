/**
 * @param {number[]} nums
 * @return {number}
 */
var findNumbers = function(nums) {    
    let evens = 0;    
    for( let i = 0; i < nums.length; i++) {
        const log10 = Math.log10(nums[i]);
        if (log10 & 1) {
            evens++;
        }
    }    
    return evens;
};