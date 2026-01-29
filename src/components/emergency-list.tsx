'use client';

import type { Emergency, IncidentType } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Flame, HeartPulse, Car, Tornado, Siren, LucideIcon, ArrowDownUp } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

type EmergencyListProps = {
  emergencies: Emergency[];
};

const incidentIcons: Record<IncidentType, LucideIcon> = {
  medical: HeartPulse,
  fire: Flame,
  accident: Car,
  disaster: Tornado,
  crime: Siren,
};

const getPriorityClassNames = (score: number): string => {
  if (score > 75) return 'bg-destructive text-destructive-foreground hover:bg-destructive/90';
  if (score > 50) return 'bg-chart-1 text-primary-foreground hover:bg-chart-1/90';
  if (score > 25) return 'bg-chart-4 text-primary-foreground hover:bg-chart-4/90';
  return 'bg-chart-2 text-primary-foreground hover:bg-chart-2/90';
};

const PriorityBadge = ({ score }: { score: number }) => (
    <Badge className={cn('font-bold w-14 justify-center', getPriorityClassNames(score))}>
        {score}
    </Badge>
);

export default function EmergencyList({ emergencies }: EmergencyListProps) {
  const sortedEmergencies = [...emergencies].sort((a, b) => b.priorityScore - a.priorityScore);

  return (
    <TooltipProvider>
      <div className="w-full">
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px] text-center">Priority</TableHead>
                <TableHead>Incident</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Distance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedEmergencies.length > 0 ? (
                sortedEmergencies.map((emergency) => {
                  const Icon = incidentIcons[emergency.incidentType] || Siren;
                  const capitalizedType = emergency.incidentType.charAt(0).toUpperCase() + emergency.incidentType.slice(1);

                  return (
                    <TableRow key={emergency.id} className="animate-in fade-in-50">
                      <TableCell className="font-medium text-center">
                        <PriorityBadge score={emergency.priorityScore} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                           <Tooltip>
                            <TooltipTrigger asChild>
                                <Icon className="h-5 w-5 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{capitalizedType}</p>
                            </TooltipContent>
                          </Tooltip>
                          <span className='font-medium'>{capitalizedType}</span>
                        </div>
                      </TableCell>
                      <TableCell>{emergency.location}</TableCell>
                      <TableCell className="text-right">{emergency.distance} mi</TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No active emergencies.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </TooltipProvider>
  );
}
