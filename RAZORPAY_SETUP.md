# Razorpay Integration Setup

## Prerequisites
1. Razorpay account (sign up at https://razorpay.com)
2. React Native project setup

## Installation

The Razorpay React Native SDK has been installed:
```bash
npm install react-native-razorpay
```

## Configuration

### 1. Update Razorpay Keys

Edit `src/config/razorpay.js` and replace the placeholder keys with your actual Razorpay keys:

```javascript
export const RAZORPAY_CONFIG = {
  // Replace with your actual test keys from Razorpay Dashboard
  key_id: 'rzp_test_YOUR_ACTUAL_KEY_HERE',
  key_secret: 'YOUR_ACTUAL_SECRET_KEY_HERE',
  // ... rest of config
};
```

### 2. Android Setup

Add the following to your `android/app/build.gradle`:

```gradle
android {
    defaultConfig {
        // ... existing config
        manifestPlaceholders = [
            'razorpayKey': 'rzp_test_YOUR_KEY_HERE'
        ]
    }
}
```

### 3. iOS Setup

For iOS, you'll need to add the Razorpay framework. Follow the official Razorpay React Native documentation for iOS setup.

## Usage

The payment integration is now ready to use. When users click on any payment method (Credit/Debit, Net Banking, Wallet, or UPI), it will open the Razorpay payment gateway.

### Payment Flow

1. User selects a payment method
2. Razorpay payment modal opens
3. User completes payment
4. Success/Error callback is handled
5. User is navigated to Order screen on success

### Customization

You can customize the payment experience by:

1. **User Details**: Pass user details to `getPaymentOptions(amount, userDetails)`
2. **Theme**: Update `theme_color` in the config
3. **Logo**: Update `app_logo` URL in the config
4. **Amount**: The amount is automatically converted to paise

### Testing

Use Razorpay test cards for testing:
- Card Number: 4111 1111 1111 1111
- Expiry: Any future date
- CVV: Any 3 digits

## Production Deployment

Before going live:

1. Replace test keys with live keys in `src/config/razorpay.js`
2. Update the key in `android/app/build.gradle`
3. Test thoroughly with small amounts
4. Implement proper error handling and logging

## Support

For issues with Razorpay integration, refer to:
- [Razorpay React Native Documentation](https://razorpay.com/docs/payments/payment-gateway/react-native-integration/standard/)
- [Razorpay Support](https://razorpay.com/support/) 