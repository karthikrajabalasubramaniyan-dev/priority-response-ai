'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { EmergencyFormData } from '@/lib/types';
import {
  EmergencyFormSchema,
  severities,
  incidentTypes,
  timeSensitivities,
  trafficConditions,
  historicalRisks,
} from '@/lib/types';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Zap } from 'lucide-react';
import { Slider } from './ui/slider';

type EmergencyFormProps = {
  onAnalyze: (data: EmergencyFormData) => void;
  isLoading: boolean;
};

export default function EmergencyForm({ onAnalyze, isLoading }: EmergencyFormProps) {
  const form = useForm<EmergencyFormData>({
    resolver: zodResolver(EmergencyFormSchema),
    defaultValues: {
      severity: 'moderate',
      incidentType: 'medical',
      location: '',
      distance: 5,
      timeSensitivity: 'normal',
      trafficCondition: 'normal',
      historicalRisk: 'normal',
    },
  });

  function onSubmit(data: EmergencyFormData) {
    onAnalyze(data);
  }

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <Card>
      <CardHeader>
        <CardTitle>New Emergency</CardTitle>
        <CardDescription>Fill in the details to analyze and prioritize the incident.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="incidentType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Incident Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select incident type" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {incidentTypes.map(type => (
                          <SelectItem key={type} value={type}>{capitalize(type)}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="severity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Severity</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select severity level" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {severities.map(level => (
                          <SelectItem key={level} value={level}>{capitalize(level.replace('-', ' '))}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 123 Main St, Cityville" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="distance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Distance to Nearest Unit</FormLabel>
                  <FormControl>
                    <div>
                        <Slider
                        min={0}
                        max={50}
                        step={0.5}
                        value={[field.value]}
                        onValueChange={(values) => field.onChange(values[0])}
                        />
                    </div>
                  </FormControl>
                  <FormDescription>In miles. Current: {field.value} mi</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="timeSensitivity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time Sensitivity</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select time sensitivity" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {timeSensitivities.map(item => (
                          <SelectItem key={item} value={item}>{capitalize(item)}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="trafficCondition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Traffic Condition</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select traffic condition" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {trafficConditions.map(item => (
                          <SelectItem key={item} value={item}>{capitalize(item)}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
                control={form.control}
                name="historicalRisk"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Historical Risk of Location</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select historical risk" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {historicalRisks.map(item => (
                          <SelectItem key={item} value={item}>{capitalize(item)}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Zap className="mr-2 h-4 w-4" />
              )}
              Analyze Emergency
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
