/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */

var merge = function (nums1, m, nums2, n) {
  let currentSize = m;

  const insert = (item, currentP) => {
    for (let i = currentSize; i > currentP; i--) {
      nums1[i] = nums1[i - 1];
    }
    nums1[currentP] = item;
    currentSize++;
  };

  for (let i = 0, p1 = 0, p2 = 0; i < m + n; i++) {
    if (nums1[i] >= nums2[p2] || p1 >= m) {
      insert(nums2[p2], i);
      p2++;
    } else {
      p1++;
    }
  }
};
