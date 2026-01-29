import { z } from 'zod';

export const severities = ['life-threatening', 'critical', 'moderate', 'low'] as const;
export const incidentTypes = ['medical', 'fire', 'accident', 'disaster', 'crime'] as const;
export const timeSensitivities = ['golden hour', 'trapped victims', 'fire spread', 'normal'] as const;
export const trafficConditions = ['normal', 'heavy'] as const;
export const historicalRisks = ['high', 'normal'] as const;

export type Severity = (typeof severities)[number];
export type IncidentType = (typeof incidentTypes)[number];
export type TimeSensitivity = (typeof timeSensitivities)[number];
export type TrafficCondition = (typeof trafficConditions)[number];
export type HistoricalRisk = (typeof historicalRisks)[number];

export const EmergencyFormSchema = z.object({
  severity: z.enum(severities),
  incidentType: z.enum(incidentTypes),
  location: z.string().min(3, { message: 'Location must be at least 3 characters.' }),
  distance: z.coerce.number().min(0).max(50),
  timeSensitivity: z.enum(timeSensitivities),
  trafficCondition: z.enum(trafficConditions),
  historicalRisk: z.enum(historicalRisks),
});

export type EmergencyFormData = z.infer<typeof EmergencyFormSchema>;

export type AnalysisResult = {
  priorityScore: number;
  explanation: string;
  recommendation: {
    recommendedUnit: string;
    eta: number;
    backupUnit: string;
    reasoning: string;
  };
};

export type Emergency = {
  id: string;
} & EmergencyFormData & AnalysisResult;
