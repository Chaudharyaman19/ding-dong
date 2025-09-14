import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { checkApiHealth, runApiDiagnostics, API_URL_CONFIG, testApiConnectionSimple, discoverWorkingApiUrl, updateApiUrlConfig } from '../config/env';
import { useDispatch, useSelector } from 'react-redux';
import { fetchActiveCategories } from '../redux/slices/category';
import Toast from 'react-native-toast-message';

const APIDebugger = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector((state) => state.category);

  const testBasicConnectivity = async () => {
    setIsLoading(true);
    try {
      // console.log('🔍 Testing basic connectivity...');
      const result = await testApiConnectionSimple();
      setResults({ type: 'basic', data: result });
      
      if (result.success) {
        Toast.show({ type: 'success', text1: 'Basic Connectivity - SUCCESS', text2: `API server is reachable! Status: ${result.status || 'OK'} Data received: ${result.data ? 'Yes' : 'No'}` });
      } else {
        Toast.show({ type: 'error', text1: 'Basic Connectivity - FAILED', text2: `Cannot reach API server: ${result.error || result.status}` });
      }
    } catch (error) {
      setResults({ type: 'basic', error: error });
      Toast.show({ type: 'error', text1: 'Basic Connectivity - ERROR', text2: `Test failed with error: ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const testApiHealth = async () => {
    setIsLoading(true);
    try {
      // console.log('🔍 Testing API health with current config:', API_URL_CONFIG);
      const healthResult = await checkApiHealth();
      setResults({ type: 'health', data: healthResult });
      
      if (healthResult.working) {
        Toast.show({ type: 'success', text1: 'API Health Check - SUCCESS', text2: `API server is reachable! URL: ${healthResult.url} Endpoint: ${healthResult.endpoint}` });
      } else {
        Toast.show({ type: 'error', text1: 'API Health Check - FAILED', text2: 'API server is not reachable.' });
      }
    } catch (error) {
      setResults({ type: 'health', error: error.message });
      Toast.show({ type: 'error', text1: 'Error', text2: `Health check failed: ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const runFullDiagnostics = async () => {
    setIsLoading(true);
    try {
      // console.log('🔍 Running full API diagnostics...');
      const results = await runApiDiagnostics();
      setResults({ type: 'diagnostics', data: results });
      
      const workingEndpoints = Object.values(results.endpoints).filter(ep => ep.ok).length;
      const failingEndpoints = Object.values(results.endpoints).filter(ep => !ep.ok).length;
      
      Toast.show({ type: 'info', text1: 'Full Diagnostics Complete', text2: `Basic connectivity: ${results.basicConnectivity ? '✅' : '❌'} API connectivity: ${results.apiConnectivity ? '✅' : '❌'} Working endpoints: ${workingEndpoints} Failing endpoints: ${failingEndpoints}` });
    } catch (error) {
      setResults({ type: 'diagnostics', error: error });
      Toast.show({ type: 'error', text1: 'Diagnostics Failed', text2: `Diagnostics failed with error: ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const testCategoryAPI = async () => {
    setIsLoading(true);
    try {
      // console.log('🔍 Testing Category API with Redux...');
      const result = await dispatch(fetchActiveCategories()).unwrap();
      setResults({ type: 'category', data: result });
      
      if (result && result.data && result.data.length > 0) {
        Toast.show({ type: 'success', text1: 'Category API - SUCCESS', text2: `Successfully fetched ${result.data.length} categories! First category: ${result.data[0]?.categoryTitle || result.data[0]?.name || 'Unknown'}` });
      } else {
        Toast.show({ type: 'info', text1: 'Category API - PARTIAL SUCCESS', text2: 'API call succeeded but no categories were returned.' });
      }
    } catch (error) {
      setResults({ type: 'category', error: error });
      Toast.show({ type: 'error', text1: 'Category API - FAILED', text2: `Category API call failed: ${error}` });
    } finally {
      setIsLoading(false);
    }
  };

  const testDirectFetch = async () => {
    setIsLoading(true);
    try {
      // console.log('🔍 Testing direct fetch to API...');
      const response = await fetch('http://d4dramadresses.com:8000/category/get-active-categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });
      
      const data = await response.json();
      setResults({ type: 'direct', data: { status: response.status, data } });
      
      if (response.ok) {
        Toast.show({ type: 'success', text1: 'Direct Fetch - SUCCESS', text2: `Direct API call successful! Status: ${response.status} Categories found: ${data.data?.length || 0}` });
      } else {
        Toast.show({ type: 'error', text1: 'Direct Fetch - FAILED', text2: `Direct API call failed with status: ${response.status}` });
      }
    } catch (error) {
      setResults({ type: 'direct', error: error.message });
      Toast.show({ type: 'error', text1: 'Error', text2: `Direct fetch failed: ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const checkReduxState = () => {
    // console.log('=== REDUX STATE CHECK ===');
    // console.log('Categories:', categories);
    // console.log('Loading:', loading);
    // console.log('Error:', error);
    // console.log('Categories count:', categories ? categories.length : 0);
    // console.log('========================');
    
    Toast.show({ type: 'info', text1: 'Redux State', text2: `Categories loaded: ${categories ? categories.length : 0} Loading state: ${loading ? 'Yes' : 'No'} Error state: ${error ? 'Yes' : 'No'}` });
  };

  const discoverApiUrl = async () => {
    setIsLoading(true);
    try {
      // console.log('🔍 Discovering working API URL...');
      const workingUrl = await discoverWorkingApiUrl();
      
      if (workingUrl) {
        updateApiUrlConfig(workingUrl);
        Toast.show({ type: 'success', text1: 'API URL Discovery - SUCCESS', text2: `Found working API URL: ${workingUrl}` });
      } else {
        Toast.show({ type: 'error', text1: 'API URL Discovery - FAILED', text2: 'No working API URL found.' });
      }
    } catch (error) {
      Toast.show({ type: 'error', text1: 'API URL Discovery - ERROR', text2: `Discovery failed: ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: '#f5f5f5' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' }}>
        API Debugger
      </Text>
      
      <Text style={{ fontSize: 14, color: '#666', marginBottom: 20, textAlign: 'center' }}>
        Current API URL: {API_URL_CONFIG}
      </Text>

      <View style={{ gap: 15 }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center'
          }}
          onPress={testBasicConnectivity}
          disabled={isLoading}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isLoading ? 'Testing...' : 'Test Basic Connectivity'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#34C759',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center'
          }}
          onPress={runFullDiagnostics}
          disabled={isLoading}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isLoading ? 'Running...' : '🔧 Run Full Diagnostics'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#FF9500',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center'
          }}
          onPress={testDirectFetch}
          disabled={isLoading}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isLoading ? 'Testing...' : '🌐 Test Direct Fetch'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#AF52DE',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center'
          }}
          onPress={testCategoryAPI}
          disabled={isLoading}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isLoading ? 'Testing...' : '📱 Test Category API (Redux)'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#5856D6',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center'
          }}
          onPress={checkReduxState}
          disabled={isLoading}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isLoading ? 'Checking...' : '📊 Check Redux State'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#FF3B30',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center'
          }}
          onPress={discoverApiUrl}
          disabled={isLoading}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isLoading ? 'Discovering...' : '🔍 Discover API URL'}
          </Text>
        </TouchableOpacity>
      </View>

      {results && (
        <View style={{ marginTop: 30, padding: 15, backgroundColor: 'white', borderRadius: 8 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
            Results ({results.type})
          </Text>
          
          {results.error ? (
            <Text style={{ color: 'red', fontSize: 14 }}>
              Error: {results.error}
            </Text>
          ) : (
            <Text style={{ fontSize: 12, fontFamily: 'monospace' }}>
              {JSON.stringify(results.data, null, 2)}
            </Text>
          )}
        </View>
      )}
    </ScrollView>
  );
};

export default APIDebugger; 