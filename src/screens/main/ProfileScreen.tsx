import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { C } from '../../constants/colors';
import { Card } from '../../components/micro/Card';
import { Screen } from '../../components/shared/Screen';
import { useAddLog } from '../../hooks/useAddLog';

export function ProfileScreen(): React.JSX.Element {
  const addLog = useAddLog();

  return (
    <Screen title="Profile" subtitle="Device identity, intruder profile, and police report export.">
      <Card>
        <Text style={styles.label}>Device ID</Text>
        <Text style={styles.value}>ANDROID_ID fallback pending native binding</Text>
      </Card>
      <Card>
        <Text style={styles.label}>Intruder evidence</Text>
        <Text style={styles.value}>Photos, audio, and GPS bursts will sync to Firebase Storage.</Text>
      </Card>
      <Pressable style={styles.button} onPress={() => addLog('info', 'Police report PDF queued')}>
        <Text style={styles.buttonText}>Generate police report</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: {
    color: C.muted,
    fontSize: 12,
    fontWeight: '800',
  },
  value: {
    color: C.text,
    fontSize: 15,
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
