import auth from '@react-native-firebase/auth';

export function register(email: string, password: string) {
  return auth().createUserWithEmailAndPassword(email, password);
}

export function login(email: string, password: string) {
  return auth().signInWithEmailAndPassword(email, password);
}

export async function sendOtp(phoneNumber: string) {
  return auth().signInWithPhoneNumber(phoneNumber);
}

export function verifyOtp(confirmation: { confirm: (code: string) => Promise<unknown> }, code: string) {
  return confirmation.confirm(code);
}
