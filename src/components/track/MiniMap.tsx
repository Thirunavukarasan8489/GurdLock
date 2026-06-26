import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

export function MiniMap(): React.JSX.Element {
  return (
    <View style={styles.map}>
      <View style={styles.route} />
      <View style={[styles.pin, styles.pinA]} />
      <View style={[styles.pin, styles.pinB]} />
      <Text style={styles.label}>Breadcrumb trail ready for Google Maps</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    backgroundColor: C.accentBg,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    height: 220,
    justifyContent: 'center',
    overflow: 'hidden',
    padding: 16,
  },
  route: {
    alignSelf: 'center',
    backgroundColor: C.accent,
    borderRadius: 4,
    height: 6,
    transform: [{ rotate: '-18deg' }],
    width: '75%',
  },
  pin: {
    backgroundColor: C.red,
    borderColor: C.white,
    borderRadius: 9,
    borderWidth: 2,
    height: 18,
    position: 'absolute',
    width: 18,
  },
  pinA: {
    left: 52,
    top: 82,
  },
  pinB: {
    bottom: 74,
    right: 58,
  },
  label: {
    bottom: 14,
    color: C.accentDim,
    fontSize: 12,
    fontWeight: '800',
    left: 16,
    position: 'absolute',
  },
});
