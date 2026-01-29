'use client';

import { useState } from 'react';
import type { Emergency, AnalysisResult } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import EmergencyForm from './emergency-form';
import AnalysisResultDisplay from './analysis-result';
import EmergencyList from './emergency-list';
import { Toaster } from './ui/toaster';
import { analyzeEmergency } from '@/lib/actions';
import { EmergencyFormData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const initialEmergencies: Emergency[] = [
    {
        id: '1',
        incidentType: 'medical',
        location: '123 Maple St, Springfield',
        severity: 'critical',
        distance: 2.5,
        timeSensitivity: 'golden hour',
        trafficCondition: 'normal',
        historicalRisk: 'normal',
        priorityScore: 88,
        explanation: 'High priority due to critical medical status and time sensitivity.',
        recommendation: {
            recommendedUnit: 'Medic 1',
            eta: 5,
            backupUnit: 'Medic 2',
            reasoning: 'Closest available ALS unit.'
        }
    },
    {
        id: '2',
        incidentType: 'fire',
        location: '456 Oak Ave, Shelbyville',
        severity: 'moderate',
        distance: 5,
        timeSensitivity: 'fire spread',
        trafficCondition: 'heavy',
        historicalRisk: 'high',
        priorityScore: 72,
        explanation: 'Medium-high priority due to fire spread risk and heavy traffic.',
        recommendation: {
            recommendedUnit: 'Engine 3',
            eta: 15,
            backupUnit: 'Ladder 1',
            reasoning: 'Appropriate apparatus for a structure fire.'
        }
    }
];


export default function Dashboard() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [emergencies, setEmergencies] = useState<Emergency[]>(initialEmergencies);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async (data: EmergencyFormData) => {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const newEmergency = await analyzeEmergency(data);
      setAnalysisResult(newEmergency);
      setEmergencies(prev => [newEmergency, ...prev]);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-primary font-headline lg:text-5xl">
          Priority Response AI
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          AI-Assisted Emergency Response Prioritization System
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <EmergencyForm onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>
        <div className="lg:col-span-3 flex flex-col gap-6">
          <AnalysisResultDisplay result={analysisResult} isLoading={isLoading} />
          <Card>
            <CardHeader>
                <CardTitle>Active Emergencies</CardTitle>
                <CardDescription>Live list of ongoing emergency situations, sorted by priority.</CardDescription>
            </CardHeader>
            <CardContent>
                <EmergencyList emergencies={emergencies} />
            </CardContent>
          </Card>
        </div>
      </div>
      <Toaster />
    </div>
  );
}
