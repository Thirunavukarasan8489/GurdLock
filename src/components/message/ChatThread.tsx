import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

const THREAD = [
  { id: '1', who: 'owner', text: 'This phone is lost. Can you reply here?' },
  { id: '2', who: 'finder', text: 'Found near reception. I can return it.' },
];

export function ChatThread(): React.JSX.Element {
  return (
    <View style={styles.wrap}>
      {THREAD.map(msg => (
        <View key={msg.id} style={[styles.bubble, msg.who === 'owner' && styles.owner]}>
          <Text style={styles.text}>{msg.text}</Text>
          <Text style={styles.receipt}>{msg.who === 'owner' ? 'sent' : 'read'}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
  },
  bubble: {
    alignSelf: 'flex-start',
    backgroundColor: C.panel,
    borderRadius: 8,
    maxWidth: '86%',
    padding: 12,
  },
  owner: {
    alignSelf: 'flex-end',
    backgroundColor: C.accentBg,
  },
  text: {
    color: C.text,
    fontSize: 14,
  },
  receipt: {
    color: C.muted2,
    fontSize: 10,
    marginTop: 4,
    textAlign: 'right',
  },
});
