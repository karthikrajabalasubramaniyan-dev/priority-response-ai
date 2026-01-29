'use server';

import { z } from 'zod';
import { recommendDispatchUnit, RecommendDispatchUnitInput } from '@/ai/flows/recommend-dispatch-unit';
import { explainPriorityScore, ExplainPriorityScoreInput } from '@/ai/flows/explain-priority-score';
import { EmergencyFormSchema, AnalysisResult, Emergency } from './types';

const SEVERITY_WEIGHTS: Record<z.infer<typeof EmergencyFormSchema.shape.severity>, number> = {
  'life-threatening': 40,
  critical: 30,
  moderate: 20,
  low: 10,
};

const TIME_SENSITIVITY_WEIGHTS: Record<z.infer<typeof EmergencyFormSchema.shape.timeSensitivity>, number> = {
  'golden hour': 25,
  'trapped victims': 25,
  'fire spread': 25,
  normal: 5,
};

const TRAFFIC_WEIGHTS: Record<z.infer<typeof EmergencyFormSchema.shape.trafficCondition>, number> = {
  heavy: 15,
  normal: 0,
};

const RISK_WEIGHTS: Record<z.infer<typeof EmergencyFormSchema.shape.historicalRisk>, number> = {
  high: 10,
  normal: 0,
};

const DISTANCE_WEIGHT = -1.5;

function calculatePriorityScore(data: z.infer<typeof EmergencyFormSchema>): number {
  let score = 0;
  score += SEVERITY_WEIGHTS[data.severity] || 0;
  score += TIME_SENSITIVITY_WEIGHTS[data.timeSensitivity] || 0;
  score += TRAFFIC_WEIGHTS[data.trafficCondition] || 0;
  score += RISK_WEIGHTS[data.historicalRisk] || 0;
  score += data.distance * DISTANCE_WEIGHT;

  // Normalize score to be within 0-100
  return Math.max(0, Math.min(100, Math.round(score)));
}

export async function analyzeEmergency(
  data: z.infer<typeof EmergencyFormSchema>
): Promise<Emergency> {
  try {
    const priorityScore = calculatePriorityScore(data);

    // Mock data for recommendation flow
    const recommendInput: RecommendDispatchUnitInput = {
      incidentType: data.incidentType,
      location: data.location,
      distanceToNearestUnits: data.distance,
      availableUnits: ['Unit 12 (ALS Ambulance)', 'Engine 5 (Fire)', 'Patrol 7 (Police)'],
      etaOfNearestUnits: [data.distance * 1.5, data.distance * 2, data.distance * 2.5],
    };

    const explainInput: ExplainPriorityScoreInput = {
      ...data,
      priorityScore,
    };

    // Run AI flows in parallel
    const [recommendation, explanation] = await Promise.all([
      recommendDispatchUnit(recommendInput),
      explainPriorityScore(explainInput),
    ]);

    const result: AnalysisResult = {
      priorityScore,
      explanation: explanation.explanation,
      recommendation: {
        recommendedUnit: recommendation.recommendedUnit,
        eta: recommendation.estimatedTimeOfArrival,
        backupUnit: recommendation.backupUnitSuggestion,
        reasoning: recommendation.reasoning,
      },
    };

    return { id: new Date().toISOString(), ...data, ...result };
  } catch (error) {
    console.error("Error during emergency analysis:", error);
    throw new Error("Failed to analyze emergency. Please try again.");
  }
}
