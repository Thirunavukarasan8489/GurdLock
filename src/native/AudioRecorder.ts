import { NativeModules } from 'react-native';

import type { AudioRecorderNativeModule } from '../types/native';

const module = NativeModules.AudioRecorderModule as AudioRecorderNativeModule | undefined;

export async function startRecording(): Promise<string> {
  if (!module) {
    throw new Error('AudioRecorderModule is not linked. Foreground service implementation is required.');
  }
  return module.startRecording();
}

export async function stopRecording(): Promise<string> {
  if (!module) {
    throw new Error('AudioRecorderModule is not linked.');
  }
  return module.stopRecording();
}
