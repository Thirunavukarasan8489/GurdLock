export interface Coords {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp?: number;
}

export interface DeviceAdminNativeModule {
  isAdminActive(): Promise<boolean>;
  lockDevice(): Promise<void>;
  wipeDevice(): Promise<void>;
}

export interface SilentCameraNativeModule {
  capturePhoto(): Promise<string>;
}

export interface AudioRecorderNativeModule {
  startRecording(): Promise<string>;
  stopRecording(): Promise<string>;
}

export interface SimInfo {
  carrierName?: string;
  countryCode?: string;
  simSerial?: string;
}

export interface SimMonitorNativeModule {
  getSimInfo(): Promise<SimInfo>;
}
