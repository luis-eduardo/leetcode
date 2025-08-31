# @param {Integer} x
# @return {Boolean}
def is_palindrome(x)
    return false if x < 0
    return true if x < 10
    
    digits = x.digits    
    k = digits.length - 1
    for i in (0...digits.length)
        return false if digits[i] != digits[k]
        k -= 1
    end
    
    true
    
end