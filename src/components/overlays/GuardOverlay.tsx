import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

interface OverlayProps {
  visible: boolean;
  title: string;
  body: string;
  action?: string;
  onClose?: () => void;
}

export function GuardOverlay({ visible, title, body, action = 'Close', onClose }: OverlayProps): React.JSX.Element {
  return (
    <Modal animationType="fade" visible={visible}>
      <View style={styles.wrap}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>{body}</Text>
        {onClose ? (
          <Pressable onPress={onClose} style={styles.button}>
            <Text style={styles.buttonText}>{action}</Text>
          </Pressable>
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    backgroundColor: C.text,
    flex: 1,
    gap: 16,
    justifyContent: 'center',
    padding: 28,
  },
  title: {
    color: C.white,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  body: {
    color: C.border,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  button: {
    backgroundColor: C.accent,
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonText: {
    color: C.white,
    fontSize: 14,
    fontWeight: '800',
  },
});
