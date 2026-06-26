import { C } from '../constants/colors';
import type { LogType } from '../types/app';

export function tColor(score: number): string {
  if (score >= 80) {
    return C.red;
  }

  if (score >= 50) {
    return C.orange;
  }

  if (score >= 25) {
    return C.yellow;
  }

  return C.green;
}

export function tLabel(score: number): string {
  if (score >= 80) {
    return 'Critical';
  }

  if (score >= 50) {
    return 'High';
  }

  if (score >= 25) {
    return 'Elevated';
  }

  return 'Normal';
}

export function eColor(type: LogType): string {
  switch (type) {
    case 'critical':
      return C.red;
    case 'alert':
      return C.orange;
    case 'success':
      return C.green;
    case 'info':
    default:
      return C.accent;
  }
}
