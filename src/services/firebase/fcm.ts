import messaging from '@react-native-firebase/messaging';

import type { CommandId } from '../../constants/commands';

export async function requestMessagingPermission(): Promise<boolean> {
  const status = await messaging().requestPermission();
  return status === messaging.AuthorizationStatus.AUTHORIZED || status === messaging.AuthorizationStatus.PROVISIONAL;
}

export function onCommandReceived(handler: (command: string, payload: Record<string, string>) => void) {
  return messaging().onMessage(message => {
    const command = message.data?.command;
    if (typeof command === 'string') {
      handler(command, Object.fromEntries(Object.entries(message.data ?? {}).map(([key, value]) => [key, String(value)])));
    }
  });
}

export async function sendRemoteCommand(command: CommandId): Promise<void> {
  throw new Error(`Remote command ${command} must be sent from a trusted server or Cloud Function, not directly from the mobile client.`);
}
