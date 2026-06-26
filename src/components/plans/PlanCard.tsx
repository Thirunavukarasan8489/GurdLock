import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { C } from '../../constants/colors';

interface PlanCardProps {
  name: string;
  price: number;
  interval: string;
  features: readonly string[];
  highlighted?: boolean;
  onPress?: () => void;
}

export function PlanCard({ name, price, interval, features, highlighted, onPress }: PlanCardProps): React.JSX.Element {
  return (
    <Pressable onPress={onPress} style={[styles.card, highlighted && styles.highlighted]}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>â‚¹{price}/{interval}</Text>
      {features.map(feature => (
        <Text key={feature} style={styles.feature}>â€¢ {feature}</Text>
      ))}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.surface,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    padding: 16,
  },
  highlighted: {
    borderColor: C.accent,
  },
  name: {
    color: C.text,
    fontSize: 17,
    fontWeight: '800',
  },
  price: {
    color: C.accent,
    fontSize: 22,
    fontWeight: '800',
  },
  feature: {
    color: C.muted,
    fontSize: 13,
  },
});

