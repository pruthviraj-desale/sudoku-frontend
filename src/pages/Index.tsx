import React, { useState, useEffect, useCallback, useRef } from "react";
import { SudokuGridComponent } from "@/components/SudokuGrid";
import { ControlPanel } from "@/components/ControlPanel";
import { StatisticsPanel } from "@/components/StatisticsPanel";
import { TechExplanation } from "@/components/TechExplanation";
import {
  SudokuGrid,
  cloneGrid,
  SAMPLE_PUZZLES,
  getRandomPuzzle,
  SolverStep,
} from "@/utils/sudokuSolver";
import { toast } from "sonner";

type BackendStep = {
  action: "set" | "unset";
  row: number;
  col: number;
  value: string;
};

const Index = () => {
  const [initialGrid, setInitialGrid] = useState<SudokuGrid>(SAMPLE_PUZZLES.easy);
  const [currentGrid, setCurrentGrid] = useState<SudokuGrid>(
    cloneGrid(SAMPLE_PUZZLES.easy)
  );
  const [selectedCell, setSelectedCell] =
    useState<{ row: number; col: number } | null>(null);

  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(100);
  const [algorithm, setAlgorithm] = useState("backtracking");

  const [solvingCell, setSolvingCell] =
    useState<{ row: number; col: number } | null>(null);
  const [solvedCells, setSolvedCells] = useState<Set<string>>(new Set());
  const [conflicts, setConflicts] = useState<Set<string>>(new Set());

  const [steps, setSteps] = useState(0);
  const [backtracks, setBacktracks] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [cellsSolved, setCellsSolved] = useState(0);
  const [operationsPerSecond, setOperationsPerSecond] = useState(0);

  const [solvingSteps, setSolvingSteps] = useState<SolverStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [nativeTimeMs, setNativeTimeMs] = useState<number | null>(null);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const stepsCountRef = useRef<number>(0);

  useEffect(() => {
    setCellsSolved(initialGrid.flat().filter(c => c !== 0).length);
  }, [initialGrid]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && !isPaused) {
      timer = setInterval(() => {
        const elapsed = (Date.now() - startTimeRef.current) / 1000;
        setTimeElapsed(elapsed);
        if (elapsed > 0)
          setOperationsPerSecond(stepsCountRef.current / elapsed);
      }, 100);
    }
    return () => timer && clearInterval(timer);
  }, [isRunning, isPaused]);

  const handleCellClick = (row: number, col: number) => {
    if (!isRunning) setSelectedCell({ row, col });
  };

  /* ================= BACKEND CALL ================= */
  const handleStart = useCallback(async () => {
    if (isPaused) {
      setIsPaused(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grid: currentGrid }),
      });

      const data = await res.json();
      const now = Date.now();
      setNativeTimeMs(data.nativeTimeMs);
      console.log("nativeTimeMs:", data.nativeTimeMs);


      const stepsFromBackend: SolverStep[] = (data.steps as BackendStep[]).map(
        (s, i) => ({
          row: s.row,
          col: s.col,
          value: s.action === "set" ? Number(s.value) : 0,
          action: s.action === "set" ? "confirm" : "backtrack",
          timestamp: now + i,
        })
      );

      if (!stepsFromBackend.length) {
        toast.error("This puzzle cannot be solved!");
        return;
      }

      setSolvingSteps(stepsFromBackend);
      setCurrentStepIndex(0);
      setSolvedCells(new Set());
      setConflicts(new Set());
      setSteps(0);
      setBacktracks(0);
      setTimeElapsed(0);
      setOperationsPerSecond(0);
      startTimeRef.current = Date.now();
      stepsCountRef.current = 0;
      setIsRunning(true);
      setIsPaused(false);

      toast.success(`Starting ${algorithm} solver...`);
    } catch {
      toast.error("Failed to call solver backend");
    }
  }, [currentGrid, algorithm, isPaused]);

  /* ================= STEP REPLAY ================= */
  useEffect(() => {
    if (!isRunning || isPaused || currentStepIndex >= solvingSteps.length) return;

    const step = solvingSteps[currentStepIndex];

    // 🚀 INSTANT MODE
    if (speed >= 400) {
      setCurrentGrid(prev => {
        const grid = cloneGrid(prev);
        const solved = new Set(solvedCells);

        let idx = currentStepIndex;
        let localSteps = 0;
        let localBacktracks = 0;

        while (idx < solvingSteps.length) {
          const s = solvingSteps[idx];
          grid[s.row][s.col] = s.value;

          localSteps++;
          if (s.action === "backtrack") {
            localBacktracks++;
            solved.delete(`${s.row}-${s.col}`);
          } else {
            solved.add(`${s.row}-${s.col}`);
          }
          idx++;
        }

        setSolvedCells(solved);
        setSteps(p => p + localSteps);
        setBacktracks(p => p + localBacktracks);
        setCellsSolved(grid.flat().filter(c => c !== 0).length);
        setCurrentStepIndex(solvingSteps.length);
        setSolvingCell(null);
        setConflicts(new Set());
        setIsRunning(false);
        stepsCountRef.current += localSteps;

        toast.success("Puzzle solved successfully!");
        return grid;
      });
      return;
    }

    // 🎞️ NORMAL MODE
    const executeStep = () => {
      const newGrid = cloneGrid(currentGrid);
      newGrid[step.row][step.col] = step.value;
      setCurrentGrid(newGrid);
      setSolvingCell({ row: step.row, col: step.col });
      setSteps(p => p + 1);
      stepsCountRef.current++;

      if (step.action === "backtrack") {
        setBacktracks(p => p + 1);
        setSolvedCells(p => {
          const s = new Set(p);
          s.delete(`${step.row}-${step.col}`);
          return s;
        });
        setConflicts(new Set([`${step.row}-${step.col}`]));
        if (speed < 200) {
          setTimeout(() => setConflicts(new Set()), 200);
        } else {
          setConflicts(new Set());
        }
      } else {
        setSolvedCells(p => new Set(p).add(`${step.row}-${step.col}`));
        setCellsSolved(newGrid.flat().filter(c => c !== 0).length);
      }

      setCurrentStepIndex(p => p + 1);

      if (currentStepIndex + 1 >= solvingSteps.length) {
        setIsRunning(false);
        setSolvingCell(null);
        toast.success("Puzzle solved successfully!");
      }
    };

    const delay = speed >= 200 ? 1 : Math.max(10, 2000 / (speed * speed));
    intervalRef.current = setTimeout(executeStep, delay);

    return () => intervalRef.current && clearTimeout(intervalRef.current);
  }, [
    isRunning,
    isPaused,
    currentStepIndex,
    solvingSteps,
    currentGrid,
    speed,
    solvedCells,
  ]);

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setSolvingCell(null);
    setSolvingSteps([]);
    setCurrentStepIndex(0);
    setConflicts(new Set());
    if (intervalRef.current !== null) {
      clearTimeout(intervalRef.current);
    }
    toast.info("Solver stopped");
  };

  const handleReset = () => {
    handleStop();
    setCurrentGrid(cloneGrid(initialGrid));
    setSolvedCells(new Set());
    setSteps(0);
    setBacktracks(0);
    setTimeElapsed(0);
    setOperationsPerSecond(0);
  };

  const handleGenerateRandomPuzzle = () => {
    handleReset();
    const p = getRandomPuzzle();
    setInitialGrid(p);
    setCurrentGrid(cloneGrid(p));
    toast.success("New random puzzle generated!");
  };

  return (
    <div className="min-h-screen bg-gradient-bg p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Enhanced Sudoku Solver
          </h1>
          <p className="text-muted-foreground mt-2">
            Visualize backtracking algorithms in real-time
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <ControlPanel
              isRunning={isRunning}
              isPaused={isPaused}
              speed={speed}
              algorithm={algorithm}
              onStart={handleStart}
              onPause={() => setIsPaused(true)}
              onStop={handleStop}
              onReset={handleReset}
              onSpeedChange={setSpeed}
              onAlgorithmChange={setAlgorithm}
              onGenerateRandomPuzzle={handleGenerateRandomPuzzle}
            />

            <StatisticsPanel
              steps={steps}
              backtracks={backtracks}
              timeElapsed={timeElapsed}
              cellsSolved={cellsSolved}
              totalCells={81}
              operationsPerSecond={operationsPerSecond}
              isRunning={isRunning}
              speed={speed}
              algorithm={algorithm}
              nativeTimeMs={nativeTimeMs}
            />

            <TechExplanation />
          </div>

          <div className="lg:col-span-3 flex justify-center items-center">
            <div className="aspect-square w-full max-w-[520px]">
              <SudokuGridComponent
                grid={currentGrid}
                initialGrid={initialGrid}
                selectedCell={selectedCell}
                solvingCell={solvingCell}
                solvedCells={solvedCells}
                conflicts={conflicts}
                onCellClick={handleCellClick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
