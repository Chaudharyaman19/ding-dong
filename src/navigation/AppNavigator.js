import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabNavigator from './BottomTabNavigator';
import Product from '../screens/Product';
import WishlistScreen from '../screens/Wishlist';
import AddressScreen from '../screens/Address';
import NewAddress from '../screens/NewAddress';
import UpdateAddress from '../screens/UpdateAddress';
import TermOfUse from '../screens/TermOfUse';
import PrivacyPolicy from '../screens/PrivacyPolicy';
import Faq from '../screens/Faq';
import About from '../screens/About';
import HelpCenter from '../screens/HelpCenter';
import Outlets from '../screens/Outlets';
import ContactUs from '../screens/ContactUs';
import OutletDetail from '../screens/OutletDetail';
import Search from '../screens/Search';
import AccountScreen from '../screens/Account';
import TrackOrderScreen from '../screens/TrackOrder';
import RentScreen from '../screens/Rent';
import OrderDetail from '../screens/OrderDetail';
import Dropdown from '../screens/Dropdown';
import Return from '../screens/Return';
import PaymentScreen from '../screens/payment';
import ReturnOrderScreen from '../screens/ReturnOrder';
import OrderScreen from '../screens/Order';
import GalleryScreen from '../screens/Gallery';
import Notification from '../screens/Notification';
import WalletScreen from '../screens/Wallet';
import SizeChart from '../screens/SizeChart/index';
import ReturnPolicy from '../screens/ReturnPolicy';
import Delivery from '../screens/Delivery';
import Damage from '../screens/Damage';
import SelectDeliveryAddress from '../screens/Dropdown';
import SplashScreen from '../components/splashscreen/SplashScreen';
import CartScreen from '../screens/Cart';
import PaymentSuccess from '../screens/PaymentSuccess';
import PaymentFailure from '../screens/PaymentFailure';
import { useState } from 'react';
import TrackOrderListScreen from '../screens/TrackOrder/track-order-list';

const Stack = createNativeStackNavigator();

const MainNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen 
      name="Main" 
      component={BottomTabNavigator}
      options={{
        animation: 'fade'
      }}
    />
    <Stack.Screen name="product" component={Product} />
    <Stack.Screen name="wishlist" component={WishlistScreen} />
    <Stack.Screen name="address" component={AddressScreen} />
    <Stack.Screen name="newAddress" component={NewAddress} />
    <Stack.Screen name="UpdateAddress" component={UpdateAddress} />
    <Stack.Screen name="term" component={TermOfUse} />
    <Stack.Screen name="privacy" component={PrivacyPolicy} />
    <Stack.Screen name="faq" component={Faq} />
    <Stack.Screen name="about" component={About} />
    <Stack.Screen name="helpcenter" component={HelpCenter} />
    <Stack.Screen name="outlets" component={Outlets} />
    <Stack.Screen name="contact" component={ContactUs} />
    <Stack.Screen name="outletDetail" component={OutletDetail} />
    <Stack.Screen name="search" component={Search} />
    <Stack.Screen name="account" component={AccountScreen} />
    <Stack.Screen name="trackOrder" component={TrackOrderListScreen} />
    <Stack.Screen name="trackOrderScreen" component={TrackOrderScreen} />
    <Stack.Screen name="RentScreen" component={RentScreen} />
    <Stack.Screen name="OrderDetail" component={OrderDetail} />
    <Stack.Screen name="payment" component={PaymentScreen} />
    <Stack.Screen name="Dropdown" component={Dropdown} />
    <Stack.Screen name="Return" component={Return} />
    <Stack.Screen name="ReturnOrder" component={ReturnOrderScreen} />
    <Stack.Screen name="order-history" component={OrderScreen} />
    <Stack.Screen name="gallery" component={GalleryScreen} />
    <Stack.Screen name="notification" component={Notification} />
    <Stack.Screen name="walletscreen" component={WalletScreen} />
    <Stack.Screen name="sizechart" component={SizeChart} />
    <Stack.Screen name="returnPolicy" component={ReturnPolicy} />
    <Stack.Screen name="deliveryPolicy" component={Delivery} />
    <Stack.Screen name="damagePolicy" component={Damage} />
    <Stack.Screen name="selectDeliveryAddress" component={SelectDeliveryAddress} />
    <Stack.Screen name="Cart" component={CartScreen} />
    <Stack.Screen name="PaymentSuccess" component={PaymentSuccess} />
    <Stack.Screen name="PaymentFailure" component={PaymentFailure} />
  </Stack.Navigator>
);

const AppNavigator = () => {
  const [isSplashComplete, setIsSplashComplete] = useState(false);

  const handleSplashFinish = () => {
    console.log('Splash screen finished');
    setIsSplashComplete(true);
  };

  if (!isSplashComplete) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return <MainNavigator />;
};

export default AppNavigator;
