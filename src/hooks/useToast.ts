import { Alert } from 'react-native';

export function useToast() {
  return (message: string) => {
    Alert.alert('GuardLock', message);
  };
}
