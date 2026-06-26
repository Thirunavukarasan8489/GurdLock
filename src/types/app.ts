export type LogType = 'info' | 'success' | 'alert' | 'critical';

export interface LogEntry {
  id: string;
  type: LogType;
  msg: string;
  time: string;
}

export interface ThreatSignal {
  label: string;
  active: boolean;
  weight: number;
}

export interface Settings {
  photoPin: boolean;
  gpsPin: boolean;
  simAlert: boolean;
  lastBreath: boolean;
  behaviorAI: boolean;
  micRecord: boolean;
  airBlock: boolean;
  powerBlock: boolean;
  resetBlock: boolean;
  smsAlert: boolean;
  emailAlert: boolean;
  cloud: boolean;
  alarmSMS: boolean;
  decoy: boolean;
  remoteWipe: boolean;
  geofence: boolean;
  flashMsg: boolean;
  fakeShutdown: boolean;
  batteryBurst: boolean;
  resetSurvival: boolean;
  messaging: boolean;
  twoWay: boolean;
  readReceipts: boolean;
  portal: boolean;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  highlighted?: boolean;
}
