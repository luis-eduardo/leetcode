/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    // Check for edge cases.
    if (nums == null || nums.length == 0) {
      return nums;
    }


    // Write the unique elements into the result Array.    
    let positionInResult = 0;
    for (let i = 0; i < nums.length; i++) {
    // Same condition as in the previous loop. Except this time, we can write
    // each unique number into the result Array instead of just counting them.
      if (i == 0 || nums[i] != nums[i - 1]) {
          nums[positionInResult] = nums[i];
          positionInResult++;
      }
    }
    return positionInResult;
};