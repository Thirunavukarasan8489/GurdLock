import type { LogEntry } from '../types/app';

export function calculateThreatScore(
  pinAttempts: number,
  logs: LogEntry[],
): number {
  const wrongPinCount = Math.min(5, pinAttempts);
  const simChangeCount = logs.some(e => e.msg.toLowerCase().includes('sim'))
    ? 1
    : 0;
  const geofenceBreach = logs.some(
    e => e.msg.toLowerCase().includes('geofence') && e.type !== 'info',
  )
    ? 1
    : 0;
  const movementEvents = logs.filter(e =>
    ['alert', 'critical'].includes(e.type),
  ).length;
  const blockAttempts = logs.filter(
    e =>
      e.msg.toLowerCase().includes('intercepted') ||
      e.msg.toLowerCase().includes('blocked'),
  ).length;

  return Math.min(
    100,
    wrongPinCount * 15 +
      simChangeCount * 20 +
      geofenceBreach * 10 +
      Math.min(movementEvents, 3) * 8 +
      blockAttempts * 5,
  );
}
