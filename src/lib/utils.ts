import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getPriorityVariant(score: number): 'destructive' | 'warning' | 'info' | 'success' {
  if (score > 75) return 'destructive';
  if (score > 50) return 'warning';
  if (score > 25) return 'info';
  return 'success';
}
