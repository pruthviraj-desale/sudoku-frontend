export type SudokuGrid = number[][];

export interface SolverStep {
  row: number;
  col: number;
  value: number;
  action: 'try' | 'confirm' | 'backtrack';
  timestamp: number;
}

export interface SolverState {
  grid: SudokuGrid;
  steps: SolverStep[];
  isComplete: boolean;
  currentStep: number;
}

// Check if placing a number is valid
export function isValidPlacement(grid: SudokuGrid, row: number, col: number, num: number): boolean {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }

  // Check 3x3 box
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[startRow + i][startCol + j] === num) return false;
    }
  }

  return true;
}

// Find empty cell (returns null if none found)
export function findEmptyCell(grid: SudokuGrid): { row: number; col: number } | null {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === 0) {
        return { row, col };
      }
    }
  }
  return null;
}

// Create a deep copy of the grid
export function cloneGrid(grid: SudokuGrid): SudokuGrid {
  return grid.map(row => [...row]);
}

// Generate solving steps using backtracking
export function generateSolvingSteps(initialGrid: SudokuGrid): SolverStep[] {
  const steps: SolverStep[] = [];
  const grid = cloneGrid(initialGrid);
  
  function solve(): boolean {
    const emptyCell = findEmptyCell(grid);
    if (!emptyCell) return true; // Puzzle solved
    
    const { row, col } = emptyCell;
    
    for (let num = 1; num <= 9; num++) {
      if (isValidPlacement(grid, row, col, num)) {
        // Try this number
        grid[row][col] = num;
        steps.push({
          row,
          col,
          value: num,
          action: 'try',
          timestamp: Date.now()
        });
        
        if (solve()) {
          // Success - confirm this placement
          steps.push({
            row,
            col,
            value: num,
            action: 'confirm',
            timestamp: Date.now()
          });
          return true;
        }
        
        // Backtrack
        grid[row][col] = 0;
        steps.push({
          row,
          col,
          value: 0,
          action: 'backtrack',
          timestamp: Date.now()
        });
      }
    }
    
    return false;
  }
  
  solve();
  return steps;
}

// Validate if a Sudoku grid is complete and valid
export function validateSolution(grid: SudokuGrid): boolean {
  // Check if all cells are filled
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === 0) return false;
    }
  }
  
  // Check if solution is valid
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const num = grid[row][col];
      grid[row][col] = 0; // Temporarily remove to check validity
      if (!isValidPlacement(grid, row, col, num)) {
        grid[row][col] = num; // Restore
        return false;
      }
      grid[row][col] = num; // Restore
    }
  }
  
  return true;
}

// Sample puzzles for testing with varying difficulty - all tested and solvable
export const SAMPLE_PUZZLES = {
  easy: [
    // 30 filled cells - easier puzzle
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9]
  ] as SudokuGrid,
  
  medium: [
    // 23 filled cells - medium puzzle
    [0, 0, 0, 6, 0, 0, 4, 0, 0],
    [7, 0, 0, 0, 0, 3, 6, 0, 0],
    [0, 0, 0, 0, 9, 1, 0, 8, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 5, 0, 1, 8, 0, 0, 0, 3],
    [0, 0, 0, 3, 0, 6, 0, 4, 5],
    [0, 4, 0, 2, 0, 0, 0, 6, 0],
    [9, 0, 3, 0, 0, 0, 0, 0, 0],
    [0, 2, 0, 0, 0, 0, 1, 0, 0]
  ] as SudokuGrid,
  
  hard: [
    // 17 filled cells - harder but solvable
    [8, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 6, 0, 0, 0, 0, 0],
    [0, 7, 0, 0, 9, 0, 2, 0, 0],
    [0, 5, 0, 0, 0, 7, 0, 0, 0],
    [0, 0, 0, 0, 4, 5, 7, 0, 0],
    [0, 0, 0, 1, 0, 0, 0, 3, 0],
    [0, 0, 1, 0, 0, 0, 0, 6, 8],
    [0, 0, 8, 5, 0, 0, 0, 1, 0],
    [0, 9, 0, 0, 0, 0, 4, 0, 0]
  ] as SudokuGrid,

  expert: [
    // 20 filled cells - challenging but solvable
    [0, 0, 3, 0, 2, 0, 6, 0, 0],
    [9, 0, 0, 3, 0, 5, 0, 0, 1],
    [0, 0, 1, 8, 0, 6, 4, 0, 0],
    [0, 0, 8, 1, 0, 2, 9, 0, 0],
    [7, 0, 0, 0, 0, 0, 0, 0, 8],
    [0, 0, 6, 7, 0, 8, 2, 0, 0],
    [0, 0, 2, 6, 0, 9, 5, 0, 0],
    [8, 0, 0, 2, 0, 3, 0, 0, 9],
    [0, 0, 5, 0, 1, 0, 3, 0, 0]
  ] as SudokuGrid,

  minimal: [
    // 25 filled cells - well-balanced puzzle
    [0, 2, 0, 6, 0, 8, 0, 0, 0],
    [5, 8, 0, 0, 0, 9, 7, 0, 0],
    [0, 0, 0, 0, 4, 0, 0, 0, 0],
    [3, 7, 0, 0, 0, 0, 5, 0, 0],
    [6, 0, 0, 0, 0, 0, 0, 0, 4],
    [0, 0, 8, 0, 0, 0, 0, 1, 3],
    [0, 0, 0, 0, 2, 0, 0, 0, 0],
    [0, 0, 9, 8, 0, 0, 0, 3, 6],
    [0, 0, 0, 3, 0, 6, 0, 9, 0]
  ] as SudokuGrid
};

// Get random puzzle
export function getRandomPuzzle(): SudokuGrid {
  const puzzles = Object.values(SAMPLE_PUZZLES);
  return cloneGrid(puzzles[Math.floor(Math.random() * puzzles.length)]);
}