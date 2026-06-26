import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';
import { MSG_TYPES } from '../../constants/messageTypes';

export function MessageCenter(): React.JSX.Element {
  return (
    <View style={styles.wrap}>
      {MSG_TYPES.map(type => (
        <View key={type.id} style={styles.item}>
          <Text style={styles.title}>{type.label}</Text>
          <Text style={styles.body}>{type.body}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 10,
  },
  item: {
    backgroundColor: C.cardAlt,
    borderRadius: 8,
    gap: 4,
    padding: 12,
  },
  title: {
    color: C.text,
    fontSize: 14,
    fontWeight: '800',
  },
  body: {
    color: C.muted,
    fontSize: 13,
    lineHeight: 18,
  },
});
