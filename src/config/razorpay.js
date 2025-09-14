// razorpayConfig.js
import HomeIcon from "../assets/icons/home4.svg"; // Adjust path as needed

export const RAZORPAY_CONFIG = {
  // Test credentials (replace with live keys before going live)
  key_id: 'rzp_test_KWgyndyE3zYUhN',
  key_secret: 'fvo64FVRfeMGCZpMnyul80H3',

  app_name: 'Ding Dong',
  app_logo: HomeIcon,
  theme_color: '#0BBCB5',

  default_user: {
    name: 'User Name',
    email: 'user@example.com',
    contact: '9999999999'
  }
};

export const getPaymentOptions = (amount, userDetails = {}) => {
  const user = { ...RAZORPAY_CONFIG.default_user, ...userDetails };

  return {
    description: 'Payment for your order',
    image: RAZORPAY_CONFIG.app_logo,
    currency: 'INR',
    key: RAZORPAY_CONFIG.key_id,
    amount: amount * 100,
    name: RAZORPAY_CONFIG.app_name,
    order_id: userDetails?.order_id, // ✅ REQUIRED for signature verification
    prefill: {
      email: user.email,
      contact: user.contact,
      name: user.name,
    },
    theme: { color: RAZORPAY_CONFIG.theme_color },
    notes: {
      address: 'Ding Dong Corporate Office',
    },
    modal: {
      ondismiss: () => {
        console.log('Payment modal dismissed');
      },
    },
    method: {
      upi: true,
      card: true,
      netbanking: true,
      emi: false,
      paylater: false,
      wallet: false,
    },
  };
};

