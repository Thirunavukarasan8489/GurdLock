import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';

interface PaymentSheetProps {
  amount: number;
  onPay: () => void;
}

export function PaymentSheet({ amount, onPay }: PaymentSheetProps): React.JSX.Element {
  return (
    <View style={styles.sheet}>
      <Text style={styles.title}>Checkout</Text>
      <Text style={styles.amount}>₹{amount}</Text>
      <Pressable style={styles.button} onPress={onPay}>
        <Text style={styles.buttonText}>Pay with Razorpay</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: C.surface,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 16,
  },
  title: {
    color: C.text,
    fontSize: 16,
    fontWeight: '800',
  },
  amount: {
    color: C.accent,
    fontSize: 24,
    fontWeight: '800',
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
