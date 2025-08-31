/**
 * @param {number[][]} accounts
 * @return {number}
 */
var maximumWealth = function(accounts) {
    let maxWealth = 0;

    accounts.forEach(accountBanks => {
        let customerWealth = 0;
        accountBanks.forEach(ammount => {
            customerWealth += ammount;
        });

        if(customerWealth > maxWealth) {
            maxWealth = customerWealth;
        }
    });

    return maxWealth;
};