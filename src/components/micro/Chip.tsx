import React from 'react';
import { StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { C } from '../../constants/colors';

interface ChipProps {
  label: string;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export function Chip({ label, color = C.accent, style }: ChipProps): React.JSX.Element {
  return <Text style={[styles.chip, { color, borderColor: color }, style]}>{label}</Text>;
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    borderWidth: 1,
    fontFamily: 'monospace',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
});
