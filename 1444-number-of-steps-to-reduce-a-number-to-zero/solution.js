/**
 * @param {number} num
 * @return {number}
 */
var numberOfSteps = function(num) {
    if (num === 0) {
        return 0;
    }

    let log2Num = Math.log2(num);
    let binNumLength = Math.ceil(log2Num);

    if (log2Num === binNumLength) {
        binNumLength++;
    }

    let moves = binNumLength;

    for (let i = 0; i < binNumLength - 1; i++) {
        if ((num & (1 << i)) !== 0) {
            moves++;
        }
    }

    return moves;
};