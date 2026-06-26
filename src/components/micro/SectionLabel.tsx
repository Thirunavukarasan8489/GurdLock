import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

interface SectionLabelProps {
  label: string;
}

export function SectionLabel({ label }: SectionLabelProps): React.JSX.Element {
  return (
    <View style={styles.wrap}>
      <View style={styles.line} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginVertical: 8,
  },
  line: {
    backgroundColor: C.border,
    flex: 1,
    height: 1,
  },
  label: {
    color: C.muted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0,
  },
});
