import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Clock, Target, Zap, TrendingUp, Timer, Cpu, Gauge } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatisticsProps {
  steps: number;
  backtracks: number;
  timeElapsed: number;
  cellsSolved: number;
  totalCells: number;
  operationsPerSecond: number;
  isRunning: boolean;
  speed: number;
  algorithm: string;
  className?: string;
  nativeTimeMs: number | null;
}

export const StatisticsPanel: React.FC<StatisticsProps> = ({
  steps,
  backtracks,
  timeElapsed,
  cellsSolved,
  totalCells,
  operationsPerSecond,
  isRunning,
  speed,
  algorithm,
  className,
  nativeTimeMs
}) => {
  const completionPercentage = (cellsSolved / totalCells) * 100;
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
  };

  // Calculate estimated native C++ solving time (much more realistic)
  const getEstimatedNativeTime = nativeTimeMs;
  

  const formatNativeTime = (ms: number) => {
    if (ms < 0.001) return `${(ms * 1000).toFixed(0)}μs`; // Show microseconds for very small values
    if (ms < 1) return `${ms.toFixed(2)}ms`;
    if (ms < 1000) return `${Math.round(ms)}ms`;
    return `${(ms / 1000).toFixed(2)}s`;
  };

  const isInstantMode = speed >= 400;

  const StatCard = ({ 
    title, 
    value, 
    icon: Icon, 
    color = "text-foreground",
    badge,
    tooltip
  }: {
    title: string;
    value: string | number;
    icon: React.ElementType;
    color?: string;
    badge?: string;
    tooltip?: string;
  }) => {
    const CardContent = (
      <div className="flex items-center space-x-3 p-3 rounded-lg bg-background/30 border border-border/30">
        <div className={cn("p-2 rounded-full", `bg-${color.split('-')[1]}/20`)}>
          <Icon className={cn("w-4 h-4", color)} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground truncate">{title}</p>
          <div className="flex items-center gap-2">
            <p className={cn("text-lg font-bold", color)}>{value}</p>
            {badge && (
              <Badge variant="secondary" className="text-xs">
                {badge}
              </Badge>
            )}
          </div>
        </div>
      </div>
    );

    if (tooltip) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            {CardContent}
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-xs">{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      );
    }

    return CardContent;
  };

  return (
    <Card className={cn(
      "bg-card/80 backdrop-blur-sm border-border/50",
      "shadow-elevated",
      className
    )}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <div className={cn(
            "w-3 h-3 rounded-full",
            isRunning ? "bg-gradient-success animate-pulse-glow" : "bg-muted"
          )} />
          Live Statistics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="text-accent font-mono">
              {cellsSolved}/{totalCells} cells ({completionPercentage.toFixed(1)}%)
            </span>
          </div>
          <Progress 
            value={completionPercentage} 
            className="h-2 bg-background/50"
          />
        </div>

        {/* Time Metrics */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Timer className="w-4 h-4" />
            Time Metrics
          </h4>
          <div className="grid grid-cols-1 gap-3">
            <StatCard
              title="Visualization Time"
              value={formatTime(timeElapsed)}
              icon={Timer}
              color="text-primary"
              tooltip="Real-world time spent watching the solving animation"
            />
            
            <StatCard
              title="Estimated Native Time"
              value={formatNativeTime(getEstimatedNativeTime)}
              icon={Cpu}
              color="text-accent"
              tooltip="How long a C++ solver would take to solve this puzzle"
            />
            
            <StatCard
              title="Speed Multiplier"
              value={`${speed}x`}
              icon={Gauge}
              color="text-secondary"
              badge={isInstantMode ? "INSTANT" : undefined}
              tooltip={`Current solving speed setting${isInstantMode ? ' - executing like a real C++ solver' : ' - slowed for visualization'}`}
            />
          </div>
        </div>

        {/* Algorithm Performance */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Target className="w-4 h-4" />
            Algorithm Performance
          </h4>
          <div className="grid grid-cols-1 gap-3">
            <StatCard
              title="Total Steps"
              value={steps.toLocaleString()}
              icon={Target}
              color="text-secondary"
              tooltip="Number of algorithm operations performed"
            />
            
            <StatCard
              title="Backtracks"
              value={backtracks.toLocaleString()}
              icon={TrendingUp}
              color="text-destructive"
              badge={backtracks > 0 ? `${((backtracks/steps) * 100).toFixed(1)}%` : undefined}
              tooltip="Times the algorithm had to undo and try different approaches"
            />
            
            <StatCard
              title="Operations/sec"
              value={operationsPerSecond.toFixed(1)}
              icon={Zap}
              color="text-warning"
              tooltip="Current solving speed during visualization"
            />
          </div>
        </div>

        {/* Efficiency Metrics */}
        {steps > 0 && (
          <div className="pt-3 border-t border-border/30">
            <h4 className="text-sm font-medium text-foreground mb-2">
              Efficiency Metrics
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Success Rate</span>
                <span className="text-success font-mono">
                  {(((steps - backtracks) / steps) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg. Time/Cell</span>
                <span className="text-accent font-mono">
                  {cellsSolved > 0 ? (timeElapsed / cellsSolved).toFixed(2) : '0.00'}s
                </span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};