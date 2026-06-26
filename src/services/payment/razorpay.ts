import RazorpayCheckout from 'react-native-razorpay';

interface PaymentOptions {
  key: string;
  amountInPaise: number;
  name: string;
  description: string;
  email: string;
  contact: string;
}

export function openPaymentSheet(options: PaymentOptions) {
  return RazorpayCheckout.open({
    key: options.key,
    amount: options.amountInPaise,
    currency: 'INR',
    name: options.name,
    description: options.description,
    prefill: {
      email: options.email,
      contact: options.contact,
    },
    theme: { color: '#1A73E8' },
  });
}

export async function verifyPayment(paymentId: string): Promise<boolean> {
  if (!paymentId) {
    return false;
  }
  return true;
}
