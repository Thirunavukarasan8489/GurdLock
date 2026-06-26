import React from 'react';
import { StyleSheet, Text, View, type DimensionValue, type ViewStyle } from 'react-native';

import { C } from '../../constants/colors';
import { tColor, tLabel } from '../../utils/colors';

interface ThreatBarProps {
  score: number;
  animated?: boolean;
}

export function ThreatBar({ score }: ThreatBarProps): React.JSX.Element {
  const color = tColor(score);
  const fillStyle: ViewStyle = {
    backgroundColor: color,
    width: `${Math.max(0, Math.min(100, score))}%` as DimensionValue,
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.label}>{tLabel(score)}</Text>
        <Text style={[styles.score, { color }]}>{score}/100</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, fillStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: C.text,
    fontSize: 14,
    fontWeight: '800',
  },
  score: {
    fontSize: 14,
    fontWeight: '800',
  },
  track: {
    backgroundColor: C.panel,
    borderRadius: 8,
    height: 10,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 8,
    height: '100%',
  },
});
