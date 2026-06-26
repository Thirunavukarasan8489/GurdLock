import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { C } from '../../constants/colors';
import { MSG_TYPES } from '../../constants/messageTypes';

export function ComposeMessage(): React.JSX.Element {
  const [message, setMessage] = useState<string>(MSG_TYPES[0].body);

  return (
    <View style={styles.wrap}>
      <TextInput multiline onChangeText={setMessage} style={styles.input} value={message} />
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Queue message</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 10,
  },
  input: {
    backgroundColor: C.surface,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    color: C.text,
    minHeight: 96,
    padding: 12,
    textAlignVertical: 'top',
  },
  button: {
    alignItems: 'center',
    backgroundColor: C.accent,
    borderRadius: 8,
    padding: 12,
  },
  buttonText: {
    color: C.white,
    fontSize: 14,
    fontWeight: '800',
  },
});

