/**
 * @param {number[]} arr
 * @return {boolean}
 */
var validMountainArray = function(arr) {
    if(arr.length < 3) {
        return false;
    }
    if(arr[0] > arr[1]) {
        return false;
    }
    
    let inc = true;
    let dec = false;
    
    for(let i = 1; i < arr.length; i++) {
        if(arr[i] == arr[i - 1]) {
            return false;
        }
        
        //peak
        if(arr[i] < arr[i - 1] && inc) {
            inc = false;
            dec = true;
            continue;
        }
        
        if (arr[i] > arr[i - 1] && dec) {
            return false;
        }
    }
    
    return dec;
};