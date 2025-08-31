/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
  const remove = (index) => {
    for (let i = index + 1; i < nums.length; i++) {
      nums[i - 1] = nums[i];
    }
  };

  let length = nums.length;
  for (let i = 0; i < length; ) {
    if (nums[i] === val) {
      remove(i);
      length--;
    } else {
      i++;
    }
  }
  return length;
};