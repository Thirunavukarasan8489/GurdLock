import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { C } from '../constants/colors';
import { OtpInput } from '../components/shared/OtpInput';
import { Screen } from '../components/shared/Screen';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;

export function AuthScreen({ navigation }: Props): React.JSX.Element {
  const [email, setEmail] = useState('owner@example.com');
  const [otp, setOtp] = useState('');

  return (
    <Screen title="Owner account" subtitle="Firebase Auth and OTP services are wrapped for live credentials.">
      <View style={styles.form}>
        <TextInput autoCapitalize="none" keyboardType="email-address" onChangeText={setEmail} style={styles.input} value={email} />
        <OtpInput value={otp} onChange={setOtp} />
        <Pressable style={styles.button} onPress={() => navigation.replace('PinSetup', { mode: 'create' })}>
          <Text style={styles.buttonText}>Verify and continue</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 14,
  },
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
