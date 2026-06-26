import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

export function RecoveryPortal(): React.JSX.Element {
  return (
    <View style={styles.portal}>
      <Text style={styles.title}>Recovery portal</Text>
      <Text style={styles.body}>Browser-safe view for finder replies and owner contact.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  portal: {
    backgroundColor: C.text,
    borderRadius: 8,
    gap: 8,
    padding: 16,
  },
  title: {
    color: C.white,
    fontSize: 18,
    fontWeight: '800',
  },
  body: {
    color: C.border,
    fontSize: 13,
    lineHeight: 19,
  },
});
