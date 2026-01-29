'use client';

import type { AnalysisResult } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { ShieldAlert, Ambulance, Users, BrainCircuit, Lightbulb } from 'lucide-react';

type AnalysisResultProps = {
  result: AnalysisResult | null;
  isLoading: boolean;
};

const PriorityScoreRing = ({ score }: { score: number }) => {
    const getScoreColor = (s: number) => {
        if (s > 75) return 'text-destructive';
        if (s > 50) return 'text-chart-1';
        if (s > 25) return 'text-chart-4';
        return 'text-chart-2';
    };

    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center w-36 h-36">
            <svg className="absolute w-full h-full transform -rotate-90">
                <circle
                    className="text-muted"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50%"
                    cy="50%"
                />
                <circle
                    className={cn('transition-all duration-1000 ease-out', getScoreColor(score))}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50%"
                    cy="50%"
                />
            </svg>
            <span className={cn('text-4xl font-bold', getScoreColor(score))}>
                {score}
            </span>
        </div>
    );
};

export default function AnalysisResultDisplay({ result, isLoading }: AnalysisResultProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Analysis in Progress...</CardTitle>
          <CardDescription>The AI is calculating priority and recommendations.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center">
            <Skeleton className="w-36 h-36 rounded-full" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-10 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card className="flex items-center justify-center min-h-[400px]">
        <div className="text-center text-muted-foreground p-8">
            <BrainCircuit className="mx-auto h-12 w-12 mb-4"/>
            <h3 className="text-lg font-medium">Awaiting Analysis</h3>
            <p className="text-sm">Submit an emergency report to see the AI analysis here.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="animate-in fade-in-50">
      <CardHeader>
        <CardTitle>Analysis Complete</CardTitle>
        <CardDescription>AI-generated priority and dispatch recommendations.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-secondary/50 rounded-lg">
          <div className="flex-shrink-0">
            <PriorityScoreRing score={result.priorityScore} />
          </div>
          <div className="flex-grow text-center sm:text-left">
            <h3 className="text-lg font-semibold flex items-center gap-2 justify-center sm:justify-start">
                <ShieldAlert className="w-5 h-5"/>
                Priority Score Explanation
            </h3>
            <p className="text-muted-foreground">{result.explanation}</p>
          </div>
        </div>

        <div>
            <h3 className="text-lg font-semibold flex items-center gap-2 mb-2">
                <Lightbulb className="w-5 h-5"/>
                Dispatch Recommendation
            </h3>
            <div className="space-y-4 text-sm p-4 border rounded-lg">
                <div className="flex items-start gap-3">
                    <Ambulance className="w-5 h-5 mt-0.5 text-primary flex-shrink-0"/>
                    <div>
                        <span className="font-semibold">Recommended Unit:</span>
                        <p className="text-muted-foreground">{result.recommendation.recommendedUnit} (ETA: {result.recommendation.eta} mins)</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 mt-0.5 text-primary flex-shrink-0"/>
                    <div>
                        <span className="font-semibold">Backup Unit:</span>
                        <p className="text-muted-foreground">{result.recommendation.backupUnit}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <BrainCircuit className="w-5 h-5 mt-0.5 text-primary flex-shrink-0"/>
                    <div>
                        <span className="font-semibold">Reasoning:</span>
                        <p className="text-muted-foreground">{result.recommendation.reasoning}</p>
                    </div>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
