declare module 'react-native-razorpay' {
  interface RazorpayOptions {
    key: string;
    amount: number;
    currency: string;
    name: string;
    description?: string;
    prefill?: {
      email?: string;
      contact?: string;
    };
    theme?: {
      color?: string;
    };
  }

  const RazorpayCheckout: {
    open(options: RazorpayOptions): Promise<unknown>;
  };

  export default RazorpayCheckout;
}
