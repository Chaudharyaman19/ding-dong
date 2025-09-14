import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { View, Text } from 'react-native';
import { Provider } from 'react-redux';
import store from './src/redux/store/store';
import Toast from 'react-native-toast-message';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.log('Error:', error);
    console.log('Error Info:', errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' }}>
            Something went wrong
          </Text>
          <Text style={{ fontSize: 14, textAlign: 'center', marginBottom: 20, color: '#666' }}>
            Please restart the app
          </Text>
          {this.state.error && (
            <Text style={{ fontSize: 14, color: '#999', textAlign: 'center' }}>
              Error: {this.state.error.message}
            </Text>
          )}
        </View>
      );
    }
    return this.props.children;
  }
}

const App = () => {
  return (
    <NavigationContainer>
      <ErrorBoundary>
        <Provider store={store}>
          <AppNavigator />
          <Toast
            position="bottom"
            bottomOffset={20}
          />
    </Provider>
    </ErrorBoundary>
      </NavigationContainer>
  );
};

export default App;