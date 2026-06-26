export const CMDS = [
  { id: 'lock', label: 'Lock Device', tone: 'critical' },
  { id: 'ring', label: 'Ring Alarm', tone: 'alert' },
  { id: 'locate', label: 'Send Location', tone: 'info' },
  { id: 'photo', label: 'Capture Photo', tone: 'alert' },
  { id: 'message', label: 'Show Message', tone: 'info' },
  { id: 'wipe', label: 'Remote Wipe', tone: 'critical' },
] as const;

export type CommandId = (typeof CMDS)[number]['id'];
