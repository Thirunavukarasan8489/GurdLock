import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { C } from '../constants/colors';
import { Card } from '../components/micro/Card';
import { Screen } from '../components/shared/Screen';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'TrialWelcome'>;

export function TrialWelcomeScreen({ navigation }: Props): React.JSX.Element {
  return (
    <Screen title="Start 7-day trial" subtitle="Enable recovery tools now. Billing can be connected in the Plans tab.">
      <Card glow>
        <Text style={styles.big}>7 days</Text>
        <Text style={styles.copy}>Remote commands, recovery messages, and evidence reports are ready to wire to Firebase.</Text>
      </Card>
      <Pressable style={styles.button} onPress={() => navigation.replace('Auth')}>
        <Text style={styles.buttonText}>Start trial</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  big: {
    color: C.accent,
    fontSize: 34,
    fontWeight: '800',
  },
  copy: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  button: {
    alignItems: 'center',
    backgroundColor: C.accent,
    borderRadius: 8,
    padding: 14,
  },
  buttonText: {
    color: C.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
