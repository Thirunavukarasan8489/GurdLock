import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';
import type { Settings } from '../../types/app';
import { Dot } from '../micro/Dot';

interface ActiveProtectionsProps {
  settings: Settings;
}

export function ActiveProtections({ settings }: ActiveProtectionsProps): React.JSX.Element {
  const entries = Object.entries(settings).slice(0, 16);

  return (
    <View style={styles.grid}>
      {entries.map(([key, enabled]) => (
        <View key={key} style={styles.item}>
          <Dot on={enabled} />
          <Text style={styles.label}>{key}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  item: {
    alignItems: 'center',
    backgroundColor: C.cardAlt,
    borderRadius: 8,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 7,
    width: '48%',
  },
  label: {
    color: C.text,
    flex: 1,
    fontSize: 11,
    fontWeight: '700',
  },
});
