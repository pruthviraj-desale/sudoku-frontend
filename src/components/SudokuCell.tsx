import React from 'react';
import { cn } from '@/lib/utils';

interface SudokuCellProps {
  value: number;
  row: number;
  col: number;
  isGiven: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
  isSolving: boolean;
  isSolved: boolean;
  hasConflict: boolean;
  onClick: (row: number, col: number) => void;
  className?: string;
}

export const SudokuCell: React.FC<SudokuCellProps> = ({
  value,
  row,
  col,
  isGiven,
  isSelected,
  isHighlighted,
  isSolving,
  isSolved,
  hasConflict,
  onClick,
  className
}) => {
  const isRightBorder = (col + 1) % 3 === 0 && col < 8;
  const isBottomBorder = (row + 1) % 3 === 0 && row < 8;

  return (
    <div
      className={cn(
        "sudoku-cell",
        "w-12 h-12 border border-grid-line bg-card",
        "flex items-center justify-center cursor-pointer",
        "text-lg font-bold select-none",
        "transition-all duration-300 ease-smooth",
        {
          // Border styling for 3x3 boxes
          "border-r-2 border-r-grid-thick": isRightBorder,
          "border-b-2 border-b-grid-thick": isBottomBorder,
          
          // Cell states
          "text-cell-given": isGiven && !isSolving && !isSolved,
          "text-cell-user": !isGiven && !isSolving && !isSolved,
          "text-cell-solving": isSolving,
          "text-cell-solved": isSolved,
          "text-cell-conflict": hasConflict,
          
          // Background states
          "bg-primary/20": isSelected,
          "bg-accent/10": isHighlighted,
          "bg-success/20": isSolved,
          "bg-destructive/20": hasConflict,
          
          // Animations
          "animate-solving-pulse": isSolving,
          "animate-success-flash": isSolved,
          "animate-conflict-shake": hasConflict,
          
          // Hover effects
          "hover:bg-cell-hover/10 hover:shadow-glow hover:scale-105": !isSolving && !hasConflict,
        },
        className
      )}
      onClick={() => onClick(row, col)}
    >
      {value !== 0 && (
        <span className={cn(
          "transition-all duration-200",
          {
            "font-extrabold": isGiven,
            "font-semibold": !isGiven,
          }
        )}>
          {value}
        </span>
      )}
    </div>
  );
};