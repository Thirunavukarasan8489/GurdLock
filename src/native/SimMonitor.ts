import { NativeModules } from 'react-native';

import type { SimInfo, SimMonitorNativeModule } from '../types/native';

const module = NativeModules.SimMonitorModule as SimMonitorNativeModule | undefined;

export async function getSimInfo(): Promise<SimInfo> {
  if (!module) {
    throw new Error('SimMonitorModule is not linked. Telephony native implementation is required.');
  }
  return module.getSimInfo();
}
