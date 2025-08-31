# @param {Integer[][]} grid
# @return {Integer}
def unique_paths_iii(grid)
    start = [-1,-1]
    goal = [-1,-1]
    empty_squares = 0
    m = grid.length
    n = grid[0].length
    
    for i in (0...m)
        for k in (0...n)
            start = [i, k] if grid[i][k] == 1
            goal = [i, k] if grid[i][k] == 2
            empty_squares += 1 if grid[i][k] == 0
        end
    end
    
    traverse(grid, start, goal, empty_squares, [])
end

def traverse(grid, start, goal, empty_squares, visited)
    new_visited = visited + [start]
    
    if start == goal
        return new_visited.length - 2 == empty_squares ? 1 : 0
    end
    
    valid_paths = 0
    
    up = [start.first, start.last - 1]
    if can_visit(grid, up, new_visited)
        valid_paths += traverse(grid, up, goal, empty_squares, new_visited)
    end
    
    right = [start.first + 1, start.last]
    if can_visit(grid, right, new_visited)
        valid_paths += traverse(grid, right, goal, empty_squares,new_visited)
    end
    
    down = [start.first, start.last + 1]
    if can_visit(grid, down, new_visited)
        valid_paths += traverse(grid, down, goal, empty_squares, new_visited)
    end
    
    left = [start.first - 1, start.last]
    if can_visit(grid, left, new_visited)
        valid_paths += traverse(grid, left, goal, empty_squares, new_visited)
    end
    
    return valid_paths
end

def can_visit(grid, square, visited)
    return false if square.first < 0 or square.first >= grid.length
    return false if square.last < 0 or square.last >= grid[0].length
    
    p = grid[square.first][square.last]
    return false unless p == 0 or p == 2
    return false if visited.include?(square)
    
    true
end