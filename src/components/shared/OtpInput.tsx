import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { C } from '../../constants/colors';

interface OtpInputProps {
  value: string;
  onChange: (val: string) => void;
}

export function OtpInput({ value, onChange }: OtpInputProps): React.JSX.Element {
  const digits = value.padEnd(6, ' ').slice(0, 6).split('');

  return (
    <View style={styles.wrap}>
      <TextInput
        keyboardType="number-pad"
        maxLength={6}
        onChangeText={text => onChange(text.replace(/\D/g, '').slice(0, 6))}
        style={styles.hidden}
        value={value}
      />
      <View style={styles.boxes} pointerEvents="none">
        {digits.map((digit, index) => (
          <View key={`${index}-${digit}`} style={styles.box}>
            <Text style={styles.digit}>{digit.trim()}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    minHeight: 54,
  },
  hidden: {
    ...StyleSheet.absoluteFill,
    color: 'transparent',
    opacity: 0.02,
  },
  boxes: {
    flexDirection: 'row',
    gap: 8,
  },
  box: {
    alignItems: 'center',
    backgroundColor: C.surface,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    height: 54,
    justifyContent: 'center',
  },
  digit: {
    color: C.text,
    fontSize: 20,
    fontWeight: '800',
  },
});

