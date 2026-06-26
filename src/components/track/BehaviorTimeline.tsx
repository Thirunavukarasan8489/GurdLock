import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

const EVENTS = ['Wrong PIN detected', 'Location burst queued', 'SIM status verified', 'Owner notified'];

export function BehaviorTimeline(): React.JSX.Element {
  return (
    <View style={styles.wrap}>
      {EVENTS.map((event, index) => (
        <View key={event} style={styles.row}>
          <Text style={styles.index}>{index + 1}</Text>
          <Text style={styles.event}>{event}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 10,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  index: {
    backgroundColor: C.panel,
    borderRadius: 8,
    color: C.text,
    fontSize: 12,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  event: {
    color: C.text,
    flex: 1,
    fontSize: 14,
  },
});
