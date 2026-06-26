import storage from '@react-native-firebase/storage';

export async function uploadPhoto(uid: string, localPath: string): Promise<string> {
  const ref = storage().ref(`users/${uid}/evidence/photos/${Date.now()}.jpg`);
  await ref.putFile(localPath);
  return ref.getDownloadURL();
}

export async function uploadAudio(uid: string, localPath: string): Promise<string> {
  const ref = storage().ref(`users/${uid}/evidence/audio/${Date.now()}.m4a`);
  await ref.putFile(localPath);
  return ref.getDownloadURL();
}
