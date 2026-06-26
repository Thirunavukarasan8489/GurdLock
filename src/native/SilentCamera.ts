import { NativeModules } from 'react-native';

import type { SilentCameraNativeModule } from '../types/native';

const module = NativeModules.SilentCameraModule as SilentCameraNativeModule | undefined;

export async function capturePhoto(): Promise<string> {
  if (!module) {
    throw new Error('SilentCameraModule is not linked. CameraX native implementation is required.');
  }
  return module.capturePhoto();
}
