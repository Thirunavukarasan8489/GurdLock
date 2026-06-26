import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';
import { Card } from '../micro/Card';
import { Dot } from '../micro/Dot';

interface SecurityCheckCardProps {
  armed: boolean;
  score: number;
}

export function SecurityCheckCard({ armed, score }: SecurityCheckCardProps): React.JSX.Element {
  return (
    <Card glow={armed}>
      <View style={styles.row}>
        <View style={styles.copy}>
          <Text style={styles.title}>Security self-check</Text>
          <Text style={styles.sub}>Camera, GPS, SIM, device admin, messaging</Text>
        </View>
        <Dot on={armed} size={16} color={score > 70 ? C.red : C.green} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: C.text,
    fontSize: 18,
    fontWeight: '800',
  },
  sub: {
    color: C.muted,
    fontSize: 13,
    lineHeight: 18,
  },
});
