import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

interface Props { visible: boolean; seconds?: number }

export function MicIndicator({ visible, seconds = 0 }: Props): React.JSX.Element | null {
  if (!visible) { return null; }
  return (
    <View style={styles.wrap}>
      <Text style={styles.text}>MIC REC {seconds}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: C.red,
    padding: 8,
  },
  text: {
    color: C.white,
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
  },
});
