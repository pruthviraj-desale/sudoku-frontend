import React from 'react';
import { SudokuCell } from './SudokuCell';
import { cn } from '@/lib/utils';

export type SudokuGrid = number[][];

interface SudokuGridProps {
  grid: SudokuGrid;
  initialGrid: SudokuGrid;
  selectedCell: { row: number; col: number } | null;
  solvingCell: { row: number; col: number } | null;
  solvedCells: Set<string>;
  conflicts: Set<string>;
  onCellClick: (row: number, col: number) => void;
  className?: string;
}

export const SudokuGridComponent: React.FC<SudokuGridProps> = ({
  grid,
  initialGrid,
  selectedCell,
  solvingCell,
  solvedCells,
  conflicts,
  onCellClick,
  className
}) => {
  const getHighlightedCells = (row: number, col: number) => {
    if (!selectedCell) return false;
    
    // Highlight same row, column, or 3x3 box
    return (
      selectedCell.row === row ||
      selectedCell.col === col ||
      (Math.floor(selectedCell.row / 3) === Math.floor(row / 3) &&
       Math.floor(selectedCell.col / 3) === Math.floor(col / 3))
    );
  };

  const getCellKey = (row: number, col: number) => `${row}-${col}`;

  return (
    <div className={cn(
      "grid-container",
      "grid grid-cols-9 gap-0 p-4 rounded-xl bg-gradient-bg",
      "border-2 border-grid-thick shadow-elevated",
      "w-fit mx-auto",
      className
    )}>
      {grid.map((row, rowIndex) =>
        row.map((cell, colIndex) => {
          const cellKey = getCellKey(rowIndex, colIndex);
          const isGiven = initialGrid[rowIndex][colIndex] !== 0;
          const isSelected = selectedCell?.row === rowIndex && selectedCell?.col === colIndex;
          const isHighlighted = getHighlightedCells(rowIndex, colIndex) && !isSelected;
          const isSolving = solvingCell?.row === rowIndex && solvingCell?.col === colIndex;
          const isSolved = solvedCells.has(cellKey);
          const hasConflict = conflicts.has(cellKey);

          return (
            <SudokuCell
              key={cellKey}
              value={cell}
              row={rowIndex}
              col={colIndex}
              isGiven={isGiven}
              isSelected={isSelected}
              isHighlighted={isHighlighted}
              isSolving={isSolving}
              isSolved={isSolved}
              hasConflict={hasConflict}
              onClick={onCellClick}
            />
          );
        })
      )}
    </div>
  );
};