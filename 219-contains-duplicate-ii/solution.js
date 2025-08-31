/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function(nums, k) {
    if(k === 0) {
        return false;
    }
    let window = new Set();
    //init
    for(let i = 0; i < k && i < nums.length; i++) {
        if(window.has(nums[i])) {
            return true;
        }
        window.add(nums[i]);
    }
    //move
    for(let i = k; i < nums.length; i++) {
        if(window.has(nums[i])) {
            return true;
        }
        window.delete(nums[i - k]);
        window.add(nums[i]);
    }

    return false;
};