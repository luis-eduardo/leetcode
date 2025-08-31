# @param {Integer[]} nums
# @return {Integer[]}
def sort_array_by_parity_ii(nums)
    evens = nums.filter {|n| n % 2 == 0}
    odds = nums.filter {|n| n % 2 != 0}
    
    result = []
    for i in (0...evens.length)
        result << evens[i]
        result << odds[i]
    end
    result
end