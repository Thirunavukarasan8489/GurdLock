import firestore from '@react-native-firebase/firestore';

import type { LogEntry } from '../../types/app';

export function userDoc(uid: string) {
  return firestore().collection('users').doc(uid);
}

export function addLog(uid: string, log: LogEntry) {
  return userDoc(uid).collection('logs').doc(log.id).set(log);
}

export function listenMessages(uid: string, onChange: (messages: unknown[]) => void) {
  return userDoc(uid).collection('messages').orderBy('createdAt', 'asc').onSnapshot(snapshot => {
    onChange(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  });
}

export function updateReadReceipt(uid: string, messageId: string) {
  return userDoc(uid).collection('messages').doc(messageId).update({ read: true });
}
