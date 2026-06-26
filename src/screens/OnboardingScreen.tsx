import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { C } from '../constants/colors';
import { Card } from '../components/micro/Card';
import { Screen } from '../components/shared/Screen';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const SLIDES = ['Wrong PIN evidence', 'SIM swap alerts', 'Last Breath capture', 'Finder recovery chat'];

export function OnboardingScreen({ navigation }: Props): React.JSX.Element {
  return (
    <Screen title="Protect the phone" subtitle="Four recovery layers are prepared before theft mode starts.">
      {SLIDES.map(slide => (
        <Card key={slide}>
          <Text style={styles.slide}>{slide}</Text>
        </Card>
      ))}
      <Pressable style={styles.button} onPress={() => navigation.replace('TrialWelcome')}>
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  slide: {
    color: C.text,
    fontSize: 16,
    fontWeight: '800',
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

