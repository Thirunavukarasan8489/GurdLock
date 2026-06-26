import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { C } from '../constants/colors';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props): React.JSX.Element {
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace('Onboarding'), 2900);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.wrap}>
      <View style={styles.shield}>
        <Text style={styles.mark}>G</Text>
      </View>
      <Text style={styles.title}>GuardLock</Text>
      <Text style={styles.sub}>Recovery starts before panic does.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    backgroundColor: C.bg,
    flex: 1,
    gap: 14,
    justifyContent: 'center',
  },
  shield: {
    alignItems: 'center',
    backgroundColor: C.accent,
    borderRadius: 8,
    height: 86,
    justifyContent: 'center',
    width: 86,
  },
  mark: {
    color: C.white,
    fontSize: 42,
    fontWeight: '800',
  },
  title: {
    color: C.text,
    fontSize: 30,
    fontWeight: '800',
  },
  sub: {
    color: C.muted,
    fontSize: 14,
  },
});
