import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput } from 'react-native';

import { C } from '../constants/colors';
import { OtpInput } from '../components/shared/OtpInput';
import { Screen } from '../components/shared/Screen';

export function ForgotPinScreen(): React.JSX.Element {
  const [email, setEmail] = useState('owner@example.com');
  const [otp, setOtp] = useState('');

  return (
    <Screen title="Recover PIN" subtitle="Email OTP flow for resetting owner access.">
      <TextInput autoCapitalize="none" onChangeText={setEmail} style={styles.input} value={email} />
      <OtpInput value={otp} onChange={setOtp} />
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Reset PIN</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: C.surface,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    color: C.text,
    fontSize: 15,
    padding: 12,
  },
  button: {
    alignItems: 'center',
    backgroundColor: C.accent,
    borderRadius: 8,
    padding: 14,
  },
  buttonText: {
    color: C.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
