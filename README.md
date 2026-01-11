# Sudoku Solver Visualizer

A real-time interactive Sudoku solver with advanced visualization, performance metrics, and algorithm analysis. Built with React, TypeScript, and Tailwind CSS.

## 🎯 Features Overview

### Core Solving Engine
- **Backtracking Algorithm**: Complete Sudoku puzzle solving with step-by-step visualization
- **Real-time Validation**: Live constraint checking following Sudoku rules
- **Sample Puzzles**: Pre-loaded puzzles of varying difficulty (easy, medium, hard)

### Interactive Visualization
- **Live Grid Updates**: Watch the algorithm fill cells in real-time
- **Visual Feedback**: Highlighting of current solving cell and recently solved cells
- **Conflict Detection**: Visual indication of invalid placements
- **Speed Control**: Adjustable solving speed from 1x to 1000x+ with instant mode

### Performance Analytics
- **Dual Time Tracking**: Visualization time vs estimated native C++ performance
- **Algorithm Metrics**: Steps, backtracks, success rate, and efficiency analysis
- **Real-time Statistics**: Live operations per second and completion tracking
- **Performance Comparison**: Speed multiplier with instant solving mode

### User Interface
- **Modern Design**: Glass morphism effects with dark/light theme support
- **Responsive Layout**: Mobile-friendly grid and control panels
- **Interactive Controls**: Play, pause, stop, reset, and puzzle generation
- **Tooltips**: Detailed explanations for all statistics and controls

## 📁 Detailed File Structure & Feature Mapping

### 🔧 Core Application Files

#### `src/App.tsx` (27 lines)
**Purpose**: Application entry point and routing setup
- **Lines 1-8**: Import statements for routing, query client, and UI components
- **Lines 9**: Query client initialization for potential future data fetching
- **Lines 11-25**: Main App component with:
  - React Query provider setup
  - Tooltip provider for UI tooltips
  - Toast notifications (dual system: default + Sonner)
  - Browser router with main index route and 404 fallback

#### `src/main.tsx` (Application Bootstrap)
**Purpose**: React application initialization and DOM mounting
- Strict mode wrapper for development debugging
- Root DOM element mounting
- CSS imports for styling

#### `src/index.css` (Design System)
**Purpose**: Global styles, design tokens, and theme definitions
- CSS custom properties for colors (HSL format)
- Dark/light theme support
- Typography scales and spacing
- Animation keyframes and transitions
- Gradient definitions and shadow styles

#### `tailwind.config.ts` (Styling Configuration)
**Purpose**: Tailwind CSS customization and design system extension
- Custom color palette mapped to CSS variables
- Typography and spacing scale extensions
- Animation and transition definitions
- Responsive breakpoint configurations

### 🧩 Core Components

#### `src/pages/Index.tsx` (331 lines) - **MAIN ORCHESTRATOR**
**Purpose**: Central application logic and state management

**State Management (Lines 16-43)**:
```typescript
// Grid Management
const [initialGrid, setInitialGrid] = useState<SudokuGrid>(SAMPLE_PUZZLES.easy[0]);
const [currentGrid, setCurrentGrid] = useState<SudokuGrid>(SAMPLE_PUZZLES.easy[0]);
const [selectedCell, setSelectedCell] = useState<{row: number, col: number} | null>(null);

// Solver State
const [isRunning, setIsRunning] = useState(false);
const [isPaused, setIsPaused] = useState(false);
const [speed, setSpeed] = useState(10);
const [algorithm, setAlgorithm] = useState('backtracking');

// Visualization State
const [solvingCell, setSolvingCell] = useState<{row: number, col: number} | null>(null);
const [solvedCells, setSolvedCells] = useState<Set<string>>(new Set());
const [conflicts, setConflicts] = useState<Set<string>>(new Set());

// Statistics
const [steps, setSteps] = useState(0);
const [backtracks, setBacktracks] = useState(0);
const [timeElapsed, setTimeElapsed] = useState(0);
const [cellsSolved, setCellsSolved] = useState(0);
const [operationsPerSecond, setOperationsPerSecond] = useState(0);

// Step Management
const [solvingSteps, setSolvingSteps] = useState<SolverStep[]>([]);
const [currentStepIndex, setCurrentStepIndex] = useState(0);
```

**Core Logic Functions (Lines 45-248)**:
- **Timer Management**: Real-time statistics updates every 100ms
- **Step Execution Engine**: Processes solving steps based on speed settings
- **Event Handlers**: Cell clicks, control actions (start/pause/stop/reset)
- **Speed Optimization**: Instant execution mode for speeds ≥400x
- **Random Puzzle Generation**: Loads new puzzles from sample collection

**Rendering Structure (Lines 266-324)**:
- **Header**: Application title and description
- **Main Layout**: Three-column responsive grid
- **Component Integration**: Control panel, statistics, grid, and technical explanation

#### `src/components/SudokuGrid.tsx` (Grid Visualization)
**Purpose**: Interactive 9x9 Sudoku grid with real-time visual feedback
- **Cell Rendering**: Individual cell components with state-based styling
- **Visual States**: Empty, filled, solving, solved, conflicted cells
- **Click Handling**: Cell selection and interaction
- **Responsive Design**: Mobile-optimized grid layout
- **Animation Effects**: Smooth transitions for state changes

#### `src/components/SudokuCell.tsx` (Individual Cell Component)
**Purpose**: Single cell representation with rich visual states
- **State Management**: Value display and visual state handling
- **CSS Classes**: Dynamic styling based on cell state
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Performance**: Optimized re-rendering with React.memo

#### `src/components/ControlPanel.tsx` (158 lines) - **USER INTERFACE CONTROLS**
**Purpose**: Comprehensive control interface for solver operations

**Interface Definition (Lines 9-22)**:
```typescript
interface ControlPanelProps {
  isRunning: boolean;
  isPaused: boolean;
  speed: number;
  algorithm: string;
  onStart: () => void;
  onPause: () => void;
  onStop: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  onAlgorithmChange: (algorithm: string) => void;
  onGenerateRandomPuzzle: () => void;
  className?: string;
}
```

**Control Elements (Lines 24-158)**:
- **Algorithm Selection**: Dropdown for future algorithm expansion
- **Speed Control**: Logarithmic slider from 1x to 1000x+ with visual feedback
- **Action Buttons**: Solve, Pause/Resume, Stop with dynamic states
- **Utility Functions**: Reset puzzle, generate random puzzle
- **Visual Feedback**: Icons and states change based on solver status

#### `src/components/StatisticsPanel.tsx` (233 lines) - **PERFORMANCE ANALYTICS**
**Purpose**: Comprehensive real-time performance monitoring and analysis

**Props Interface (Lines 9-20)**:
```typescript
interface StatisticsProps {
  steps: number;                    // Algorithm operations count
  backtracks: number;              // Failed attempts requiring backtracking
  timeElapsed: number;             // Real-world visualization time
  cellsSolved: number;             // Completed cells count
  totalCells: number;              // Total puzzle cells (81)
  operationsPerSecond: number;     // Current solving speed
  isRunning: boolean;              // Solver active state
  speed: number;                   // Speed multiplier setting
  algorithm: string;               // Current algorithm name
  className?: string;
}
```

**Time Calculations (Lines 43-56)**:
```typescript
// Realistic C++ solver time estimation
const getEstimatedNativeTime = () => {
  const puzzleDifficulty = backtracks / Math.max(steps, 1); // 0-1 difficulty scale
  const baseTime = 0.05; // 50 microseconds base time
  const complexityMultiplier = 1 + (puzzleDifficulty * 10); // 1x to 11x based on backtracks
  const emptyFactorContribution = (totalCells - cellsSolved) * 0.001; // 1μs per empty cell
  return Math.max(0.01, baseTime * complexityMultiplier + emptyFactorContribution); // minimum 10μs
};

const formatNativeTime = (ms: number) => {
  if (ms < 1) return `${ms.toFixed(1)}ms`;
  if (ms < 1000) return `${Math.round(ms)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
};
```

**Statistics Sections**:
1. **Progress Bar (Lines 126-138)**: Visual completion percentage
2. **Time Metrics (Lines 140-172)**: 
   - Visualization Time: Real-world animation time
   - Estimated Native Time: C++ solver equivalent
   - Speed Multiplier: Current speed setting with instant mode indicator
3. **Algorithm Performance (Lines 174-206)**:
   - Total Steps: Operation count
   - Backtracks: Failed attempts with percentage
   - Operations/sec: Current solving speed
4. **Efficiency Metrics (Lines 208-229)**:
   - Success Rate: Percentage of successful operations
   - Average Time/Cell: Time per solved cell

**Tooltip System (Lines 94-107)**:
- **Contextual Help**: Detailed explanations for each statistic
- **Educational Value**: Helps users understand algorithm behavior
- **Implementation**: Radix UI tooltip component with custom styling

#### `src/components/TechExplanation.tsx` (Technical Documentation)
**Purpose**: Educational content explaining algorithms and implementation
- **Algorithm Description**: Detailed explanation of backtracking approach
- **Complexity Analysis**: Time and space complexity information
- **Implementation Details**: Technical insights into the solving process
- **Performance Notes**: Speed optimization explanations

### 🧮 Algorithm Engine

#### `src/utils/sudokuSolver.ts` (182 lines) - **CORE ALGORITHM IMPLEMENTATION**
**Purpose**: Complete Sudoku solving logic with step-by-step generation

**Type Definitions (Lines 1-16)**:
```typescript
export type SudokuGrid = number[][]; // 9x9 grid representation

export interface SolverStep {
  row: number;                      // Grid row (0-8)
  col: number;                      // Grid column (0-8)
  value: number;                    // Number placed (1-9)
  action: 'place' | 'backtrack' | 'confirm'; // Step type
  timestamp: number;                // Execution time
}

export interface SolverState {
  grid: SudokuGrid;                 // Current grid state
  steps: SolverStep[];              // All steps taken
  isComplete: boolean;              // Puzzle solved flag
  currentStepIndex: number;         // Current step position
}
```

**Core Validation Logic (Lines 18-60)**:
```typescript
// Validates if number placement follows Sudoku rules
export const isValidPlacement = (grid: SudokuGrid, row: number, col: number, num: number): boolean => {
  // Row validation: Check horizontal uniqueness
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }
  
  // Column validation: Check vertical uniqueness
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }
  
  // 3x3 box validation: Check subgrid uniqueness
  const startRow = row - row % 3;
  const startCol = col - col % 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[i + startRow][j + startCol] === num) return false;
    }
  }
  
  return true;
};
```

**Step Generation Algorithm (Lines 80-137)**:
```typescript
// Generates complete solving sequence using backtracking
export const generateSolvingSteps = (initialGrid: SudokuGrid): SolverStep[] => {
  const steps: SolverStep[] = [];
  const grid = cloneGrid(initialGrid);
  
  const solve = (): boolean => {
    const emptyCell = findEmptyCell(grid);
    if (!emptyCell) return true; // Puzzle complete
    
    const { row, col } = emptyCell;
    
    for (let num = 1; num <= 9; num++) {
      if (isValidPlacement(grid, row, col, num)) {
        // Place number and record step
        grid[row][col] = num;
        steps.push({
          row, col, value: num,
          action: 'place',
          timestamp: Date.now()
        });
        
        if (solve()) {
          // Confirm successful placement
          steps.push({
            row, col, value: num,
            action: 'confirm',
            timestamp: Date.now()
          });
          return true;
        }
        
        // Backtrack: remove number and record failure
        grid[row][col] = 0;
        steps.push({
          row, col, value: 0,
          action: 'backtrack',
          timestamp: Date.now()
        });
      }
    }
    
    return false; // No solution found
  };
  
  solve();
  return steps;
};
```

**Sample Puzzles (Lines 139-182)**:
```typescript
export const SAMPLE_PUZZLES = {
  easy: [
    // 3 easy puzzles with fewer empty cells
  ],
  medium: [
    // 3 medium puzzles with moderate difficulty
  ],
  hard: [
    // 3 hard puzzles with high difficulty
  ]
};

// Returns random puzzle from collection
export const getRandomPuzzle = (): SudokuGrid => {
  const difficulties = ['easy', 'medium', 'hard'] as const;
  const randomDifficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
  const puzzles = SAMPLE_PUZZLES[randomDifficulty];
  return puzzles[Math.floor(Math.random() * puzzles.length)];
};
```

### 🎨 UI Component Library

#### `src/components/ui/` (Shadcn/ui Components)
**Purpose**: Reusable UI primitives with consistent design system
- **button.tsx**: Button component with variants (primary, secondary, outline, ghost)
- **card.tsx**: Container components (Card, CardHeader, CardContent, CardTitle)
- **progress.tsx**: Progress bar with customizable styling
- **badge.tsx**: Small status indicators and labels
- **slider.tsx**: Range input for speed control
- **select.tsx**: Dropdown selection component
- **tooltip.tsx**: Contextual help and information display
- **toast.tsx & toaster.tsx**: Notification system components

#### `src/lib/utils.ts` (Utility Functions)
**Purpose**: Common utility functions and helpers
- **cn()**: Class name merging utility using clsx and tailwind-merge
- **Type utilities**: TypeScript helper types and functions

### 🔧 Configuration Files

#### `vite.config.ts` (Build Configuration)
**Purpose**: Vite build tool configuration
- **Path resolution**: Alias setup for clean imports (@/ → src/)
- **Plugin configuration**: React plugin and TypeScript support
- **Build optimization**: Development and production settings

#### `tsconfig.json` (TypeScript Configuration)
**Purpose**: TypeScript compiler settings
- **Strict mode**: Enhanced type checking and safety
- **Module resolution**: ES modules with proper path mapping
- **JSX support**: React JSX transformation
- **Import paths**: Absolute imports with @ alias

## 🚀 Performance Optimizations

### Speed Control System
1. **Low Speeds (1x-50x)**: Visual animation with delays for educational viewing
2. **Medium Speeds (51x-399x)**: Faster animation with reduced delays
3. **High Speeds (400x+)**: Instant execution mimicking native C++ performance

### Native Time Estimation Algorithm
The estimated native time uses a sophisticated calculation:
- **Base Time**: 50 microseconds (realistic C++ operation time)
- **Difficulty Multiplier**: 1x to 11x based on backtrack percentage
- **Empty Cell Factor**: 1 microsecond per remaining empty cell
- **Minimum Floor**: 10 microseconds to account for basic operations

### Memory Management
- **Efficient State Updates**: Batch updates for high-speed solving
- **Optimized Re-renders**: React.memo and careful dependency management
- **Step Management**: Efficient step generation and execution

## 🎯 Algorithm Analysis Features

### Real-time Metrics
- **Steps**: Total algorithm operations performed
- **Backtracks**: Failed attempts requiring strategy changes
- **Success Rate**: Percentage of successful operations
- **Operations/Second**: Current solving speed during visualization

### Educational Value
- **Visual Learning**: Watch the algorithm make decisions
- **Performance Comparison**: Visualization vs native speed
- **Complexity Understanding**: See why some puzzles are harder
- **Efficiency Analysis**: Learn about algorithm optimization

## 🔮 Future Enhancements

### Algorithm Expansion
- **Multiple Algorithms**: Add constraint propagation, naked singles, hidden pairs
- **Algorithm Comparison**: Side-by-side performance analysis
- **Custom Heuristics**: User-configurable solving strategies

### Advanced Features
- **Puzzle Generation**: Create new puzzles with difficulty selection
- **Solution Validation**: Multiple solution detection
- **Export/Import**: Save and load custom puzzles
- **Performance Profiling**: Detailed algorithm analysis

---

## Lovable Project Info

**URL**: https://lovable.dev/projects/49718329-cf48-44bf-b0c2-5f87035d2c9d

### Development Setup

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm i

# Start development server
npm run dev
```

### Technologies Used
- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

### Deployment
Simply open [Lovable](https://lovable.dev/projects/49718329-cf48-44bf-b0c2-5f87035d2c9d) and click on Share → Publish.

This README provides a comprehensive map of every feature and its implementation location, making it easy to understand and extend the codebase.