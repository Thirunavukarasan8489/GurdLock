import React from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { C } from '../../constants/colors';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  glow?: boolean;
  onPress?: () => void;
}

export function Card({ children, style, glow, onPress }: CardProps): React.JSX.Element {
  const content = <View style={[styles.card, glow && styles.glow, style]}>{children}</View>;

  if (onPress) {
    return <Pressable onPress={onPress}>{content}</Pressable>;
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.card,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
  },
  glow: {
    borderColor: C.accent,
  },
});
