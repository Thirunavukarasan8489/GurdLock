import { NativeModules } from 'react-native';

import type { DeviceAdminNativeModule } from '../types/native';

const module = NativeModules.DeviceAdminModule as DeviceAdminNativeModule | undefined;

function requireModule(): DeviceAdminNativeModule {
  if (!module) {
    throw new Error('DeviceAdminModule is not linked. Register the Android native package before use.');
  }
  return module;
}

export const DeviceAdmin = {
  isAdminActive: () => requireModule().isAdminActive(),
  lockDevice: () => requireModule().lockDevice(),
  wipeDevice: () => requireModule().wipeDevice(),
};
