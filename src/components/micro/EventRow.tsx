import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';
import type { LogEntry } from '../../types/app';
import { eColor } from '../../utils/colors';
import { Dot } from './Dot';

interface EventRowProps {
  entry: LogEntry;
}

export function EventRow({ entry }: EventRowProps): React.JSX.Element {
  return (
    <View style={styles.row}>
      <Dot on color={eColor(entry.type)} size={10} />
      <View style={styles.copy}>
        <Text style={styles.msg}>{entry.msg}</Text>
        <Text style={styles.meta}>{entry.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 8,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  msg: {
    color: C.text,
    fontSize: 14,
  },
  meta: {
    color: C.muted2,
    fontSize: 11,
  },
});
