=begin
# Definition for Employee.
class Employee
    attr_accessor :id, :importance, :subordinates
    def initialize( id, importance, subordinates)
        @id = id
        @importance = importance
        @subordinates = subordinates
    end
end
=end

# @param {Employee} employees
# @param {Integer} id
# @return {Integer}
def get_importance(employees, id)
    given_employee = employees.find {|e| e.id == id}
    return 0 unless given_employee
    return given_employee.importance unless given_employee.subordinates
    
    subordinates_importance = 0
    given_employee.subordinates.each do |sub_id|
        subordinates_importance += get_importance(employees, sub_id)
    end
    
    given_employee.importance + subordinates_importance
    
end