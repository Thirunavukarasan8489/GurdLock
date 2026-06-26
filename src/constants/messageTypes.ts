export const MSG_TYPES = [
  { id: 'finder', label: 'Finder note', body: 'This phone is lost. Please contact the owner.' },
  { id: 'reward', label: 'Reward offer', body: 'A reward is available for safe return.' },
  { id: 'police', label: 'Police notice', body: 'This device is tracked and reported lost.' },
] as const;

export type MessageTypeId = (typeof MSG_TYPES)[number]['id'];
