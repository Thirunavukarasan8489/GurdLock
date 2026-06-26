import React from 'react';
import { StyleSheet, View } from 'react-native';

import { C } from '../../constants/colors';

interface DotProps {
  on: boolean;
  color?: string;
  size?: number;
}

export function Dot({ on, color = C.green, size = 8 }: DotProps): React.JSX.Element {
  return (
    <View
      style={[
        styles.dot,
        on ? styles.dotOn : styles.dotOff,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: on ? color : C.border2,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  dot: {
    borderWidth: 1,
    borderColor: C.white,
  },
  dotOn: {
    opacity: 1,
  },
  dotOff: {
    opacity: 0.55,
  },
});
