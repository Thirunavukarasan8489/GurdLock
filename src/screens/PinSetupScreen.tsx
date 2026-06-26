import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { C } from '../constants/colors';
import { Dot } from '../components/micro/Dot';
import { PinPad } from '../components/shared/PinPad';
import { Screen } from '../components/shared/Screen';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'PinSetup'>;

export function PinSetupScreen({ navigation, route }: Props): React.JSX.Element {
  const [pin, setPin] = useState('');
  const mode = route.params?.mode ?? 'create';
  const complete = pin.length === 4;
  const dots = useMemo(() => [0, 1, 2, 3], []);

  function handleKey(key: string) {
    if (key === 'del') {
      setPin(value => value.slice(0, -1));
      return;
    }
    setPin(value => (value.length < 4 ? `${value}${key}` : value));
  }

  return (
    <Screen title={mode === 'change' ? 'Change PIN' : 'Create PIN'} subtitle="A 4-digit PIN gates owner access and false-trigger checks.">
      <View style={styles.dots}>
        {dots.map(index => <Dot key={index} on={index < pin.length} size={14} color={C.accent} />)}
      </View>
      <PinPad onPress={handleKey} />
      <Pressable disabled={!complete} style={[styles.button, !complete && styles.disabled]} onPress={() => navigation.replace('MainTabs')}>
        <Text style={styles.buttonText}>Enter app</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  dots: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
    paddingVertical: 12,
  },
  button: {
    alignItems: 'center',
    backgroundColor: C.accent,
    borderRadius: 8,
    padding: 14,
  },
  disabled: {
    backgroundColor: C.border2,
  },
  buttonText: {
    color: C.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
