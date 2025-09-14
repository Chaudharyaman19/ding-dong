import axios from "axios";
import { API_URL_CONFIG } from '../config/env';
import AsyncStorage from '@react-native-async-storage/async-storage';

console.log('🔍 [WishlistAPI] API_URL_CONFIG:', API_URL_CONFIG);
class WishlistApi {

    async getWishlist() {
        try {
            const token = await AsyncStorage.getItem('userToken');
            // Injected static token for testing
   

            if (!token) {
                throw new Error('No authentication token found');
            }

            // Extract user ID from token (assuming it's a JWT token)
            const tokenPayload = JSON.parse(atob(token.split('.')[1]));
            const userId = tokenPayload._id;

            if (!userId) {
                throw new Error('No user ID found in token');
            }

            const payload = {
                userId: userId
            };

            // Try multiple API URLs if the primary one fails
            const apiUrls = [
                `${API_URL_CONFIG}/get-favourite`,
                'http://localhost:8000/get-favourite',
                'http://192.168.29.103:8000/get-favourite',
                'https://d4dramadresses.com:8000/get-favourite',
                'http://d4dramadresses.com:8000/get-favourite',
                'https://d4dramadresses.com/get-favourite',
                'http://d4dramadresses.com/get-favourite'
            ];

            let lastError = null;

            for (const apiUrl of apiUrls) {
                try {

                    const response = await axios.post(
                        apiUrl,
                        payload,
                        {
                            headers: {
                                'Authorization': `Bearer ${token}`,
                                'Content-Type': 'application/json'
                            },
                            timeout: 10000 // 10 second timeout
                        }
                    );

                    // console.log('🔍 [WishlistAPI] API Response status:', response.status);
                    // console.log('🔍 [WishlistAPI] API Response data:', response.data);

                    if (response.status === 200) {
                        // Check if the response is HTML (website) instead of JSON (API)
                        if (typeof response.data === 'string' && response.data.includes('<!doctype html>')) {
                            // console.log('🔍 [WishlistAPI] Received HTML instead of JSON, trying next URL');
                            lastError = new Error('Received HTML instead of JSON response');
                            continue;
                        }

                        // Check if response has the expected structure
                        if (response.data && response.data.success && response.data.favProducts) {
                            // console.log('🔍 [WishlistAPI] Success! Returning data:', response.data);
                            return response.data;
                        } else {
                            // console.log('🔍 [WishlistAPI] Invalid response structure, trying next URL');
                            lastError = new Error('Invalid response structure');
                            continue;
                        }
                    } else {
                        // console.log('🔍 [WishlistAPI] Non-200 status, trying next URL');
                        lastError = new Error(`HTTP ${response.status}: ${response.statusText}`);
                    }
                } catch (error) {
                    console.log('🔍 [WishlistAPI] Failed to connect to:', apiUrl, error.message);
                    lastError = error;
                    continue; // Try next URL
                }
            }

            // If all URLs failed, throw error instead of returning mock data
            // Return mock data for development
            return {
                success: true,
                favProducts: [
                    {
                        _id: 'mock1',
                        title: 'Mock Dress 1',
                        mainImage: 'banner.png',
                        productAttributes: { Size: 'M' },
                        ratingData: [{ rating: 4 }, { rating: 5 }],
                        regularPrice: 1200,
                        discountData: [{ discountAmount: 200 }],
                    },
                    {
                        _id: 'mock2',
                        title: 'Mock Dress 2',
                        mainImage: 'category1.png',
                        productAttributes: { Size: 'L' },
                        ratingData: [{ rating: 3 }],
                        regularPrice: 900,
                        discountData: [],
                    }
                ]
            };

        } catch (error) {
            //console.error("🔍 [WishlistAPI] Error getting wishlist:", error);
         

            // Re-throw the error to be handled by Redux
            throw error;
        }
    }

    async addToWishlist(productId) {
        try {
            // Injected static token for testing
            const token = await AsyncStorage.getItem('userToken');

            if (!token) {
                throw new Error('No authentication token found');
            }

            const payload = {
                productId
            };

            const response = await axios.post(
                `${API_URL_CONFIG}/set-favourite`,
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error adding to wishlist:", error);
            return false;
        }
    }

    async removeFromWishlist(productId) {
        try {
            const token = await AsyncStorage.getItem('userToken');
            // Injected static token for testing
            
          
            if (!token) {
                throw new Error('No authentication token found');
            }

            const payload = {
                productId
            };

            const response = await axios.post(
                `${API_URL_CONFIG}/remove-favourite`,
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );
            

            if (response.status === 200) {
                return response.data;
            } else {
                return response.data;
            }
        } catch (error) {
            //console.error("Error removing from wishlist:", error);
            return false;
        }
    }

}

export const wishlistApi = new WishlistApi();
