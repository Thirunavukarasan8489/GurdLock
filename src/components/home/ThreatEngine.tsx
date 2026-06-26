import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';
import { ThreatBar } from '../micro/ThreatBar';

interface ThreatEngineProps {
  score: number;
}

export function ThreatEngine({ score }: ThreatEngineProps): React.JSX.Element {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Threat engine</Text>
      <ThreatBar score={score} animated />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 10,
  },
  title: {
    color: C.text,
    fontSize: 16,
    fontWeight: '800',
  },
});
