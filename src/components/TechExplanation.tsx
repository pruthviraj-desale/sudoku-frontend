import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

export const TechExplanation: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <Card className={cn(
      "bg-card/80 backdrop-blur-sm border-border/50",
      "shadow-elevated",
      className
    )}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <div className="w-3 h-3 rounded-full bg-gradient-secondary animate-pulse-glow" />
          Tech Stack & Statistics Guide
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="tech-stack">
            <AccordionTrigger className="text-primary font-medium">
              Tech Stack Overview
            </AccordionTrigger>
            <AccordionContent className="text-sm space-y-3">
              <div>
                <h4 className="font-semibold text-secondary">Core Framework</h4>
                <p className="text-muted-foreground">Built with React.js (v18) and TypeScript for type-safe component development</p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">UI Components</h4>
                <p className="text-muted-foreground">Shadcn/UI - A collection of reusable, accessible UI components built with Radix UI and styled with Tailwind CSS</p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Styling</h4>
                <p className="text-muted-foreground">Tailwind CSS - Utility-first CSS framework with custom design tokens and extended animation classes</p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Icons</h4>
                <p className="text-muted-foreground">Lucide React - A beautiful & consistent icon set with numerous options for UI elements</p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">State Management</h4>
                <p className="text-muted-foreground">React Hooks (useState, useEffect, useCallback, useRef) for component and application state</p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Notifications</h4>
                <p className="text-muted-foreground">Sonner - Minimal, customizable toast notifications</p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Build Tools</h4>
                <p className="text-muted-foreground">Vite - Next generation frontend tooling for fast development and optimized builds</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="algorithm">
            <AccordionTrigger className="text-primary font-medium">
              Algorithm Explanation
            </AccordionTrigger>
            <AccordionContent className="text-sm space-y-3">
              <div>
                <h4 className="font-semibold text-secondary">Backtracking</h4>
                <p className="text-muted-foreground">
                  A depth-first search algorithm that explores potential solutions by trying values (1-9) for empty cells. 
                  When a conflict is detected, it "backtracks" to previous cells and tries different values.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Constraint Propagation</h4>
                <p className="text-muted-foreground">
                  Uses logic to reduce possible values in each cell based on Sudoku rules (row, column, and box constraints).
                  More efficient than pure backtracking as it prunes impossible values earlier.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Naked Singles</h4>
                <p className="text-muted-foreground">
                  Identifies cells with only one possible value without having to try every option.
                  Faster for simpler puzzles but may struggle with complex ones.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Hybrid Approach</h4>
                <p className="text-muted-foreground">
                  Combines logical deduction methods with backtracking for optimal performance.
                  Uses constraint propagation first, then falls back to backtracking for harder puzzles.
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="stats">
            <AccordionTrigger className="text-primary font-medium">
              Statistics Explained
            </AccordionTrigger>
            <AccordionContent className="text-sm space-y-3">
              <div>
                <h4 className="font-semibold text-secondary">Time Elapsed</h4>
                <p className="text-muted-foreground">
                  Total running time of the algorithm in minutes:seconds.milliseconds format.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Total Steps</h4>
                <p className="text-muted-foreground">
                  Count of all algorithm operations, including both successful placements and backtracks.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Backtracks</h4>
                <p className="text-muted-foreground">
                  Number of times the algorithm had to undo a previous placement due to conflicts.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Backtrack Percentage</h4>
                <p className="text-muted-foreground">
                  The badge next to Backtracks shows what percentage of total steps were backtracks.
                  Lower is better - indicates a more efficient solving path.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Operations/sec</h4>
                <p className="text-muted-foreground">
                  The number of algorithm steps performed per second. Higher values indicate better performance.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Success Rate</h4>
                <p className="text-muted-foreground">
                  Percentage of steps that were successful (not backtracks). Calculated as ((steps - backtracks) / steps) × 100%.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-secondary">Avg. Time/Cell</h4>
                <p className="text-muted-foreground">
                  Average time spent per cell in seconds. Calculated as timeElapsed / cellsSolved.
                  Lower values suggest more efficient solving.
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
};