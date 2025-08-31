/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function(nums) {
    let tempSeq = maxSeq = 0;
    
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 1) {            
            tempSeq = 0;
        } else {
            tempSeq += 1;
        }
        
        maxSeq = tempSeq > maxSeq ? tempSeq : maxSeq;
    }
    
    return maxSeq;
};