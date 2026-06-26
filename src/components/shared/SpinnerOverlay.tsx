import React from 'react';
import { ActivityIndicator, Modal, StyleSheet, View } from 'react-native';

import { C } from '../../constants/colors';

interface SpinnerOverlayProps {
  visible: boolean;
}

export function SpinnerOverlay({ visible }: SpinnerOverlayProps): React.JSX.Element {
  return (
    <Modal animationType="fade" transparent visible={visible}>
      <View style={styles.backdrop}>
        <ActivityIndicator color={C.accent} size="large" />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(248,249,255,0.82)',
    flex: 1,
    justifyContent: 'center',
  },
});
