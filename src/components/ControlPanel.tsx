import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Play, Pause, Square, RotateCcw, Shuffle } from 'lucide-react';
import { cn } from '@/lib/utils';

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

export const ControlPanel: React.FC<ControlPanelProps> = ({
  isRunning,
  isPaused,
  speed,
  algorithm,
  onStart,
  onPause,
  onStop,
  onReset,
  onSpeedChange,
  onAlgorithmChange,
  onGenerateRandomPuzzle,
  className
}) => {
  const handleSpeedChange = (value: number[]) => {
    onSpeedChange(value[0]);
  };

  return (
    <Card className={cn(
      "bg-card/80 backdrop-blur-sm border-border/50",
      "shadow-elevated",
      className
    )}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <div className="w-3 h-3 rounded-full bg-gradient-primary animate-pulse-glow" />
          Sudoku Solver Controls
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Algorithm Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">
            Algorithm
          </label>
          <Select value={algorithm} onValueChange={onAlgorithmChange}>
            <SelectTrigger className="bg-background/50 border-border/50">
              <SelectValue placeholder="Select algorithm" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="backtracking">Backtracking</SelectItem>
              <SelectItem value="constraint">Constraint Propagation</SelectItem>
              <SelectItem value="naked-singles">Naked Singles</SelectItem>
              <SelectItem value="hybrid">Hybrid Approach</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Speed Control */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-muted-foreground">
              Speed
            </label>
            <span className="text-xs text-accent font-mono">
              {speed >= 450 ? "Instant" : speed >= 300 ? "Ultra Fast" : speed >= 100 ? `Turbo (${speed}x)` : `${speed}x`}
            </span>
          </div>
          <Slider
            value={[speed]}
            onValueChange={handleSpeedChange}
            max={500}
            min={1}
            step={5}
            className="w-full"
          />
        </div>

        {/* Control Buttons */}
        <div className="grid grid-cols-2 gap-3">
          {!isRunning ? (
            <Button 
              onClick={onStart}
              variant="gradient"
              size="sm"
            >
              <Play className="w-4 h-4 mr-2" />
              Solve
            </Button>
          ) : (
            <Button 
              onClick={isPaused ? onStart : onPause}
              variant="secondary"
              size="sm"
            >
              {isPaused ? (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </>
              )}
            </Button>
          )}
          
          <Button 
            onClick={onStop}
            variant="destructive"
            size="sm"
            disabled={!isRunning}
          >
            <Square className="w-4 h-4 mr-2" />
            Stop
          </Button>
        </div>

        {/* Utility Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border/30">
          <Button 
            onClick={onReset}
            variant="outline"
            size="sm"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          
          <Button 
            onClick={onGenerateRandomPuzzle}
            variant="outline"
            size="sm"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Random
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};