/**
 * @param {number[]} nums
 * @return {number[]}
 */
var maxValue = function (nums) {
  const n = nums.length;

  let pre = new Array(n);
  pre[0] = nums[0];
  for (let i = 1; i < n; i++) {
    pre[i] = Math.max(pre[i - 1], nums[i]);
  }

  let suf = new Array(n);
  suf[n - 1] = nums[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    suf[i] = Math.min(suf[i + 1], nums[i]);
  }

  let ans = new Array(n);
  ans[n - 1] = pre[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    ans[i] = pre[i];
    if (pre[i] > suf[i + 1]) {
      ans[i] = ans[i + 1];
    }
  }

  return ans;
};