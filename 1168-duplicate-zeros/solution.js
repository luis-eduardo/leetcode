/**
 * @param {number[]} arr
 * @return {void} Do not return anything, modify arr in-place instead.
 */
var duplicateZeros = function(arr) {
    let dup = arr.map(num => num);
    
    for(let i = 0, j = 0; j < arr.length; i++, j++) {
        if(dup[i] === 0) {
            arr[j] = 0;
            if(j < arr.length - 1) {
                arr[++j] = 0;
            }
        } else {
            arr[j] = dup[i];
        }
    }
    return arr;
};