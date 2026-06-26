import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';
import { CMDS } from '../../constants/commands';
import { useAddLog } from '../../hooks/useAddLog';
import { Screen } from '../../components/shared/Screen';

export function CommandScreen(): React.JSX.Element {
  const addLog = useAddLog();

  return (
    <Screen title="Commands" subtitle="FCM data command queue for the protected device.">
      <View style={styles.grid}>
        {CMDS.map(cmd => (
          <Pressable key={cmd.id} style={styles.cmd} onPress={() => addLog(cmd.tone === 'critical' ? 'critical' : 'alert', `${cmd.label} command queued`)}>
            <Text style={styles.cmdText}>{cmd.label}</Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  cmd: {
    alignItems: 'center',
    backgroundColor: C.surface,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 76,
    justifyContent: 'center',
    padding: 10,
    width: '48%',
  },
  cmdText: {
    color: C.text,
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
});
