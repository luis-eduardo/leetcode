/**
 * @param {number[]} arr
 * @return {number[]}
 */
var replaceElements = function(arr) {
    if(arr.length === 1) {
        arr[0] = -1;
        return arr;
    }
    
    let last = arr[arr.length - 1];
    arr[arr.length - 1] = -1;
    for(let i = arr.length - 2; i >= 0; i--) {
        const current = arr[i];
        arr[i] = last;
        if(current > last) {
            last = current;
        }
    }
    
    return arr;
};