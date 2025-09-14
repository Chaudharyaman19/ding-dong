// Environment configuration
// Default API URL for physical device testing
const DEFAULT_API_URL = 'https://d4dramadresses.com:8000';


// Alternative API URLs for testing - prioritize localhost for development
const ALTERNATIVE_API_URLS = [
  'http://localhost:8000', 
  'https://d4dramadresses.com:8000',          // Local development (primary)
  'http://10.0.2.2:8000',           // Android emulator localhost
  'http://192.168.121.138:8000',
  'http://192.168.29.103:8000',
  'http://192.168.121.241:8000' ,     // Local network
  'https://d4dramadresses.com:8000', // Production HTTPS
  'http://d4dramadresses.com:8000',  // Production HTTP
  'https://d4dramadresses.com',      // Production HTTPS no port
  'http://d4dramadresses.com',       // Production HTTP no port
];

// Get API URL from environment or use default
let API_URL;
try {
  const envModule = require('@env');
  API_URL = envModule.API_URL;
} catch (error) {
  // If @env is not available, use undefined
  API_URL = undefined;
}


// export const API_URL_CONFIG = API_URL || DEFAULT_API_URL;
// export const API_URL_CONFIG = API_URL || DEFAULT_API_URL;
  // export const API_URL_CONFIG = "https://d4dramadresses.com:8000"
  export const API_URL_CONFIG = "https://wc37p7qp-5000.inc1.devtunnels.ms"
// export const API_URL_CONFIG = "http://localhost:8000"




// Function to get device's local IP address
const getDeviceLocalIP = () => {
  // For React Native, we need to handle different scenarios
  // This is a simplified approach - in a real app you might want to use a library like react-native-network-info
  
  // For Android emulator, use 10.0.2.2
  // For iOS simulator, use localhost
  // For physical devices, you'd need to get the actual IP
  
  const Platform = require('react-native').Platform;
  
  if (Platform.OS === 'android') {
    // Check if running on emulator
    return 'https://d4dramadresses.com:8000';
  } else if (Platform.OS === 'ios') {
    // iOS simulator can use localhost
    return 'https://d4dramadresses.com:8000 ';
  } else {
    // Default fallback
    return 'https://d4dramadresses.com:8000'; 
  }
};

// Function to test if an API URL is working
const testApiUrl = async (url) => {
  try {
    // //console.log(`Testing API URL: ${url}`);
    const response = await fetch(`${url}/category/get-active-categories`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });
    
    if (response.ok) {
      const data = await response.json();
      // //console.log(`✅ API URL ${url} is working! Found ${data.data?.length || 0} categories`);
      return { working: true, url, data };
    } else {
      //console.log(`❌ API URL ${url} returned status: ${response.status}`);
      return { working: false, url, status: response.status };
    }
  } catch (error) {
    //console.log(`❌ API URL ${url} failed: ${error.message}`);
    return { working: false, url, error: error.message };
  }
};

// Function to discover working API URL
export const discoverWorkingApiUrl = async () => {
  //console.log('🔍 Discovering working API URL...');
  
  // Get device-specific localhost URL
  const deviceLocalhost = getDeviceLocalIP();
  //console.log('Device localhost URL:', deviceLocalhost);
  
  // For React Native, we need to use the correct localhost URL
  // localhost:8000 won't work in React Native, we need to use the device's IP or 10.0.2.2 for Android emulator
  const urlsToTest = [
    deviceLocalhost,  
    'https://d4dramadresses.com:8000',
    'http://d4dramadresses.com:8000' , 
    'https://d4dramadresses.com:8000',                 // Device-specific localhost
    'https://d4dramadresses.com:8000',           // Android emulator localhost (fallback)
    'https://d4dramadresses.com:8000',  
     // Local network IP (if available)
    'http://localhost:8000',          // Try localhost anyway
    ...ALTERNATIVE_API_URLS.filter(url => !url.includes('localhost'))
  ];
  
  //console.log('Testing URLs:', urlsToTest);
  
  for (const url of urlsToTest) {
    const result = await testApiUrl(url);
    if (result.working) {
      //console.log(`✅ Found working API URL: ${url}`);
      return url;
    }
  }
  
  //console.log('❌ No working API URL found');
  return deviceLocalhost; // Default to device-specific localhost
};

// Initialize API URL with device-specific localhost
    let API_URL_CONFIG2 = "https://d4dramadresses.com:8000" || API_URL || getDeviceLocalIP();

// Function to update API URL configuration
export const updateApiUrlConfig = (newUrl) => {
  API_URL_CONFIG2 = newUrl;
  //console.log('API URL updated to:', API_URL_CONFIG);
};

// Auto-discover working API URL on startup
export const initializeApiUrl = async () => {
  //console.log('🚀 Initializing API URL...');
  const workingUrl = await discoverWorkingApiUrl();
  updateApiUrlConfig(workingUrl);
  return workingUrl;
};

// Export the current API URL config
export { API_URL_CONFIG2};


// Global variable to store the discovered API path prefix
let API_PATH_PREFIX = '';

// Function to set the API path prefix
export const setApiPathPrefix = (prefix) => {
  API_PATH_PREFIX = prefix;
  //console.log('API path prefix set to:', prefix);
};

// Function to get the API path prefix
export const getApiPathPrefix = () => API_PATH_PREFIX;

// You can also add other environment variables here
export const ENV = {
  API_URL: API_URL_CONFIG,
  // Add other environment variables as needed
};

// Test multiple API URLs to find a working one
export const findWorkingApiUrl = async () => {
  const urlsToTest = [API_URL_CONFIG, ...ALTERNATIVE_API_URLS];

  //console.log('Testing multiple API URLs to find a working one...');

  for (const url of urlsToTest) {
    try {
      //console.log(`Testing URL: ${url}`);

      // Test different possible paths
      const testPaths = [
        '/category/get-active-categories',
        '/api/category/get-active-categories',
        '/api/v1/category/get-active-categories',
        '/v1/category/get-active-categories'
      ];

      for (const path of testPaths) {
        const testUrl = `${url}${path}`;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

        try {
          const response = await fetch(testUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            signal: controller.signal
          });

          clearTimeout(timeoutId);

          if (response.ok) {
            //console.log(`✅ Working API URL found: ${url} with path: ${path}`);
            return { baseUrl: url, pathPrefix: path.replace('/category/get-active-categories', '') };
          } else {
            //console.log(`❌ URL ${url}${path} returned status: ${response.status}`);
          }
        } catch (pathError) {
          //console.log(`❌ URL ${url}${path} failed:`, pathError.message);
        }
      }
    } catch (error) {
      //console.log(`❌ URL ${url} failed:`, error.message);
    }
  }

  //console.log('❌ No working API URL found');
  return null;
};

// Get the best available API URL
export const getBestApiUrl = async () => {
  const workingUrl = await findWorkingApiUrl();
  return workingUrl || API_URL_CONFIG;
};

// Test API connectivity
export const testApiConnection = async () => {
  try {
    //console.log('Testing API connection to:', API_URL_CONFIG);
    const response = await fetch(`${API_URL_CONFIG}/health`, {
      method: 'GET',
      timeout: 5000
    });
    //console.log('API connection test response:', response.status);
    return response.ok;
  } catch (error) {
    ////console.error('API connection test failed:', error);
    return false;
  }
};

// Test basic network connectivity
export const testNetworkConnectivity = async () => {
  try {
    //console.log('Testing basic network connectivity...');

    // Test with a known working URL first
    const testResponse = await fetch('https://httpbin.org/get', {
      method: 'GET',
      timeout: 5000
    });
    //console.log('Basic network test response:', testResponse.status);

    if (testResponse.ok) {
      //console.log('Basic network connectivity is working');

      // Now test the actual API
      const apiResponse = await fetch(`${API_URL_CONFIG}/health`, {
        method: 'GET',
        timeout: 10000
      });
      //console.log('API connectivity test response:', apiResponse.status);
      return apiResponse.ok;
    } else {
      //console.log('Basic network connectivity failed');
      return false;
    }
  } catch (error) {
    ////console.error('Network connectivity test failed:', error);
    return false;
  }
};

// Test specific API endpoints
export const testApiEndpoints = async () => {
  const possiblePrefixes = ['', '/api', '/api/v1', '/v1'];
  const endpoints = [
    { path: '/category/get-active-categories', method: 'POST' },
    { path: '/category/get-active-categories', method: 'GET' },
    { path: '/category/get-active-sub-categories', method: 'GET' },
    { path: '/category/get-categories-subcategories', method: 'POST' },
    { path: '/category/get-subcategories-by-id', method: 'POST' }
  ];

  //console.log('Testing API endpoints with different prefixes...');

  for (const prefix of possiblePrefixes) {
    //console.log(`\n--- Testing with prefix: "${prefix}" ---`);

    for (const endpoint of endpoints) {
      try {
        const fullPath = `${prefix}${endpoint.path}`;
        //console.log(`Testing endpoint: ${fullPath} with method: ${endpoint.method}`);

        const response = await fetch(`${API_URL_CONFIG}${fullPath}`, {
          method: endpoint.method,
          headers: {
            'Content-Type': 'application/json',
          },
          body: endpoint.method === 'POST' ? JSON.stringify({}) : undefined,
          timeout: 10000
        });

        //console.log(`✅ Endpoint ${fullPath} response: ${response.status}`);

        if (response.ok) {
          const data = await response.json();
          //console.log(`✅ Success! Data received:`, data);
        }
      } catch (error) {
        ////console.error(`❌ Endpoint ${prefix}${endpoint.path} failed:`, error.message);
      }
    }
  }
};

// Comprehensive API diagnostic function
export const runApiDiagnostics = async () => {
  //console.log('=== API DIAGNOSTICS START ===');
  //console.log('Current API URL:', API_URL_CONFIG);

  const results = {
    basicConnectivity: false,
    apiConnectivity: false,
    endpoints: {},
    recommendations: []
  };

  // Test 1: Basic internet connectivity
  try {
    //console.log('1. Testing basic internet connectivity...');
    const testResponse = await fetch('https://httpbin.org/get', {
      method: 'GET',
      timeout: 5000
    });
    results.basicConnectivity = testResponse.ok;
    //console.log(`✅ Basic connectivity: ${results.basicConnectivity ? 'PASS' : 'FAIL'}`);
  } catch (error) {
    //console.log(`❌ Basic connectivity: FAIL - ${error.message}`);
    results.recommendations.push('Check your internet connection');
  }

  // Test 2: API server connectivity
  try {
    //console.log('2. Testing API server connectivity...');
    const apiResponse = await fetch(`${API_URL_CONFIG}/health`, {
      method: 'GET',
      timeout: 10000
    });
    results.apiConnectivity = apiResponse.ok;
    //console.log(`✅ API connectivity: ${results.apiConnectivity ? 'PASS' : 'FAIL'}`);
  } catch (error) {
    //console.log(`❌ API connectivity: FAIL - ${error.message}`);
    results.recommendations.push('API server may be down or unreachable');
  }

  // Test 3: Individual endpoints
  const endpoints = [
    { name: 'get-active-categories', path: '/category/get-active-categories', method: 'POST' },
    { name: 'get-active-categories-get', path: '/category/get-active-categories', method: 'GET' },
    { name: 'get-active-sub-categories', path: '/category/get-active-sub-categories', method: 'POST' },
    { name: 'get-active-sub-categories-get', path: '/category/get-active-sub-categories', method: 'GET' },
    { name: 'get-categories-subcategories', path: '/category/get-categories-subcategories', method: 'POST' },
    { name: 'get-subcategories-by-id', path: '/category/get-subcategories-by-id', method: 'POST' }
  ];

  //console.log('3. Testing individual endpoints...');
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(`${API_URL_CONFIG}${endpoint.path}`, {
        method: endpoint.method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: endpoint.method === 'POST' ? JSON.stringify({}) : undefined,
        timeout: 15000
      });

      results.endpoints[endpoint.name] = {
        status: response.status,
        ok: response.ok,
        method: endpoint.method,
        path: endpoint.path
      };

      //console.log(`✅ ${endpoint.name} (${endpoint.method}): ${response.status} ${response.ok ? 'PASS' : 'FAIL'}`);

      if (response.ok) {
        try {
          const data = await response.json();
          //console.log(`   Data received: ${JSON.stringify(data).substring(0, 100)}...`);
        } catch (parseError) {
          //console.log(`   Response parsing failed: ${parseError.message}`);
        }
      }
    } catch (error) {
      results.endpoints[endpoint.name] = {
        error: error.message,
        method: endpoint.method,
        path: endpoint.path
      };
      //console.log(`❌ ${endpoint.name} (${endpoint.method}): FAIL - ${error.message}`);
    }
  }

  // Generate recommendations
  if (!results.basicConnectivity) {
    results.recommendations.push('No internet connection detected');
  } else if (!results.apiConnectivity) {
    results.recommendations.push('Internet works but API server is unreachable');
    results.recommendations.push('Check if the API server is running');
    results.recommendations.push('Verify the API URL is correct');
  } else {
    const workingEndpoints = Object.values(results.endpoints).filter(ep => ep.ok);
    const failingEndpoints = Object.values(results.endpoints).filter(ep => !ep.ok);

    if (workingEndpoints.length === 0) {
      results.recommendations.push('API server is reachable but all endpoints are failing');
      results.recommendations.push('Check API server logs for errors');
    } else if (failingEndpoints.length > 0) {
      results.recommendations.push(`Some endpoints are working (${workingEndpoints.length}), some are failing (${failingEndpoints.length})`);
      results.recommendations.push('Check specific endpoint implementations');
    }
  }

  //console.log('=== DIAGNOSTIC RESULTS ===');
  //console.log('Basic connectivity:', results.basicConnectivity ? '✅ PASS' : '❌ FAIL');
  //console.log('API connectivity:', results.apiConnectivity ? '✅ PASS' : '❌ FAIL');
  //console.log('Working endpoints:', Object.values(results.endpoints).filter(ep => ep.ok).length);
  //console.log('Failing endpoints:', Object.values(results.endpoints).filter(ep => !ep.ok).length);

  if (results.recommendations.length > 0) {
    //console.log('Recommendations:');
    results.recommendations.forEach((rec, index) => {
      //console.log(`  ${index + 1}. ${rec}`);
    });
  }

  //console.log('=== API DIAGNOSTICS END ===');
  return results;
};

// API call function
export const apiCall = async (endpoint, method = 'GET', body = null, headers = {}) => {
  try {
    // Validate and construct the URL
    let baseUrl = API_URL_CONFIG;
    // let baseUrl = "https://d4dramadresses.com:8000";

    // Ensure the base URL doesn't end with a slash
    if (baseUrl.endsWith('/')) {
      baseUrl = baseUrl.slice(0, -1);
    }

    // Ensure the endpoint starts with a slash
    let cleanEndpoint = endpoint;
    if (!cleanEndpoint.startsWith('/')) {
      cleanEndpoint = '/' + cleanEndpoint;
    }

    // Add the discovered API path prefix if available
    if (API_PATH_PREFIX && !cleanEndpoint.startsWith(API_PATH_PREFIX)) {
      cleanEndpoint = `${API_PATH_PREFIX}${cleanEndpoint}`;
    }

    const url = `${baseUrl}${cleanEndpoint}`;

    // Validate URL format
    try {
      new URL(url);
    } catch (urlError) {
      ////console.error('Invalid URL format:', url);
      throw new Error(`Invalid URL format: ${url}`);
    }

    //console.log('Making API call to:', url, 'Method:', method);
    //console.log('Full API URL:', url);
    //console.log('API_URL_CONFIG:', API_URL_CONFIG);
    //console.log('Base URL:', baseUrl);
    //console.log('Endpoint:', cleanEndpoint);

    const requestOptions = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...headers,
      },
    };

    if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      requestOptions.body = JSON.stringify(body);
      //console.log('Request body:', body);
    }

    //console.log('Request options:', requestOptions);

    // Add timeout to the request
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

    const response = await fetch(url, {
      ...requestOptions,
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    //console.log('Response status:', response.status);
    //console.log('Response headers:', response.headers);

    if (!response.ok) {
      const errorText = await response.text();
      ////console.error('Response error text:', errorText);
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }

    const data = await response.json();
    console.log('Response data:', data);
    return data;
  } catch (error) {
    // //console.error('API call error details:', {
    //   message: error.message,
    //   stack: error.stack,
    //   url: `${API_URL_CONFIG}${endpoint}`,
    //   method,
    //   body,
    //   API_URL_CONFIG,
    //   errorType: error.name,
    //   isNetworkError: error.message.includes('Network request failed'),
    //   isTimeoutError: error.name === 'AbortError'
    // });

    throw error;
  }
};

// Simple API health check
export const checkApiHealth = async () => {
  const testUrls = [
    'https://d4dramadresses.com:8000', // HTTPS (primary)
    'https://d4dramadresses.com:8000',  // HTTP (fallback)
    'https://d4dramadresses.com',      // HTTPS without port
    'https://d4dramadresses.com',       // HTTP without port
    'http://localhost:8000/api-docs/',
  ];

  //console.log('🔍 Checking API server health...');

  for (const url of testUrls) {
    try {
      //console.log(`Testing: ${url}`);

      // Test both health endpoint and category endpoint
      const endpoints = ['/health', '/category/get-active-categories'];

      for (const endpoint of endpoints) {
        try {
          const response = await fetch(`${url}${endpoint}`, {
            method: endpoint === '/health' ? 'GET' : 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: endpoint === '/category/get-active-categories' ? JSON.stringify({}) : undefined,
            timeout: 10000
          });

          if (response.ok) {
            //console.log(`✅ Server is reachable at: ${url}${endpoint}`);
            return { working: true, url: url, endpoint: endpoint };
          } else {
            //console.log(`❌ Server responded with status: ${response.status} at ${url}${endpoint}`);
          }
        } catch (endpointError) {
          //console.log(`❌ Endpoint ${endpoint} failed at ${url}: ${endpointError.message}`);
        }
      }
    } catch (error) {
      //console.log(`❌ Server unreachable at ${url}: ${error.message}`);
    }
  }

  //console.log('❌ No working API server found');
  return { working: false, url: null, endpoint: null };
};

// Simple test function to verify API connection
export const testApiConnectionSimple = async () => {
  //console.log('=== SIMPLE API CONNECTION TEST ===');
  //console.log('Testing URL:', `${API_URL_CONFIG}/category/get-active-categories`);

  try {
    const response = await fetch(`${API_URL_CONFIG}/category/get-active-categories`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });

    //console.log('Response status:', response.status);
    //console.log('Response ok:', response.ok);

    if (response.ok) {
      const data = await response.json();
      //console.log('✅ API test successful! Data received:', data);
      return { success: true, data };
    } else {
      const errorText = await response.text();
      //console.log('❌ API test failed with status:', response.status);
      //console.log('Error response:', errorText);
      return { success: false, status: response.status, error: errorText };
    }
  } catch (error) {
    //console.log('❌ API test error:', error.message);
    //console.log('Error details:', {
    //   name: error.name,
    //   message: error.message,
    //   stack: error.stack
    // });
    
    // Try alternative URLs if the primary fails
    //console.log('🔄 Trying alternative URLs...');
    const alternativeUrls = [
      'https://d4dramadresses.com:8000',     // HTTPS (primary)
      'https://d4dramadresses.com:8000',      // HTTP (fallback)
      'https://d4dramadresses.com',          // HTTPS without port
      'https://d4dramadresses.com',           // HTTP without port
      'http://10.0.2.2:8000',                // Android emulator localhost
      'http://localhost:8000',               // Localhost
    ];
    
    for (const url of alternativeUrls) {
      if (url === API_URL_CONFIG) continue; // Skip the one we already tried
      
      try {
        //console.log(`Trying alternative URL: ${url}`);
        const altResponse = await fetch(`${url}/category/get-active-categories`, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
        });
        
        if (altResponse.ok) {
          const altData = await altResponse.json();
          //console.log(`✅ Alternative URL ${url} works! Data received:`, altData);
          return { success: true, data: altData, url: url };
        }
      } catch (altError) {
        console.log(`❌ Alternative URL ${url} failed:`, altError.message);
      }
    }
    
    return { success: false, error: error.message };
  }
}; 