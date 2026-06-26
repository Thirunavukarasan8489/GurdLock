import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

interface ToggleProps {
  label: string;
  sub?: string;
  val: boolean;
  onChange: (val: boolean) => void;
  color?: string;
  locked?: boolean;
}

export function Toggle({
  label,
  sub,
  val,
  onChange,
  color = C.accent,
  locked,
}: ToggleProps): React.JSX.Element {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: val, disabled: locked }}
      disabled={locked}
      onPress={() => onChange(!val)}
      style={styles.row}>
      <View style={styles.copy}>
        <Text style={styles.label}>{label}</Text>
        {sub ? <Text style={styles.sub}>{sub}</Text> : null}
      </View>
      <View
        style={[
          styles.track,
          { backgroundColor: val ? color : C.border2 },
          locked ? styles.lockedTrack : styles.enabledTrack,
        ]}>
        <View style={[styles.knob, val && styles.knobOn]} />
      </View>
      {locked ? <Text style={styles.lock}>PRO</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    minHeight: 56,
  },
  copy: {
    flex: 1,
    gap: 3,
  },
  label: {
    color: C.text,
    fontSize: 15,
    fontWeight: '700',
  },
  sub: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  track: {
    borderRadius: 16,
    height: 28,
    justifyContent: 'center',
    paddingHorizontal: 3,
    width: 50,
  },
  knob: {
    backgroundColor: C.white,
    borderRadius: 11,
    height: 22,
    width: 22,
  },
  knobOn: {
    alignSelf: 'flex-end',
  },
  enabledTrack: {
    opacity: 1,
  },
  lockedTrack: {
    opacity: 0.55,
  },
  lock: {
    color: C.gold,
    fontSize: 11,
    fontWeight: '800',
  },
});

