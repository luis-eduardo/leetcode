# @param {String} num1
# @param {String} num2
# @return {String}
def add_strings(num1, num2)    
    num1.reverse!
    num2.reverse!
    
    larger, smaller = num1.length > num2.length ? [num1, num2] : [num2, num1]
    
    sum_str = ''
    reminder = 0
    for i in (0...larger.length)
        smaller_val = smaller.length >= i ? smaller[i].to_i : 0
        larger_val = larger[i].to_i
        step_sum = smaller_val + larger_val + reminder
        sum_str = (step_sum % 10).to_s + sum_str
        reminder = step_sum / 10
    end
    sum_str = reminder.to_s + sum_str if reminder > 0
    
    sum_str
end