import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

interface PinPadProps {
  onPress: (key: string) => void;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

export function PinPad({ onPress }: PinPadProps): React.JSX.Element {
  return (
    <View style={styles.grid}>
      {KEYS.map((key, index) =>
        key ? (
          <Pressable key={key} style={styles.key} onPress={() => onPress(key)}>
            <Text style={styles.keyText}>{key === 'del' ? 'DEL' : key}</Text>
          </Pressable>
        ) : (
          <View key={`blank-${index}`} style={styles.keyBlank} />
        ),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
  },
  key: {
    alignItems: 'center',
    backgroundColor: C.surface,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    height: 58,
    justifyContent: 'center',
    width: '30%',
  },
  keyBlank: {
    height: 58,
    width: '30%',
  },
  keyText: {
    color: C.text,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0,
  },
});
