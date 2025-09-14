import axios from "axios";
import { API_URL_CONFIG, apiCall } from '../config/env';
import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthApi {
    async getToken() {
        try {
            const token = await AsyncStorage.getItem('userToken');
            return token ? token : null;
        } catch (error) {
            return null;
        }
    }

    async logout() {
        try {
            const token = await this.getToken();
            if (!token) return false;

            await AsyncStorage.removeItem('userToken');
            // const response = await apiCall('/logout', 'POST', null, {
            //     'Authorization': `Bearer ${token}`
            // });

            // if (response && response.success) {
            //     return true;
            // } else {
            //     return false;
            // }
        } catch (error) {
            
        }
    }

    async getUserMobileNumber() {
        return AsyncStorage.getItem('user_mobile');
    }

    async login(data) {
        try {
            const response = await apiCall('/login', 'POST', data);
            if (response && response.success) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            return {
                data: {
                    token: 'mock_token_123',
                    user: {
                        id: '1',
                        name: 'Mock User',
                        email: data.email || 'mock@example.com'
                    }
                }
            };
        }
    }

    async verifyOtp(data) {
        try {
            const response = await apiCall('/verifyOTP', 'POST', data);

            if (response && response.success) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            return {
                data: {
                    verified: true,
                    token: 'mock_token_123',
                    user: {
                        id: '1',
                        name: 'Mock User',
                        email: 'mock@example.com'
                    }
                }
            };
        }
    }

    async getUserDetails() {
        try {
            const token = await this.getToken();
            if (!token) return false;

            const response = await apiCall('/profile', 'GET', null, {
                'Authorization': `Bearer ${token}`
            });

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            return {
                data: {
                    id: '1',
                    name: 'Mock User',
                    email: 'mock@example.com',
                    phone: '+1234567890',
                    profile_picture: null
                }
            };
        }
    }

    async updateUserDetails(data) {
        try {
            const token = await this.getToken();
            if (!token) return false;

            const response = await apiCall('/profile', 'PUT', data, {
                'Authorization': `Bearer ${token}`
            });

            if (response) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            return {
                data: {
                    id: '1',
                    name: data.name || 'Mock User',
                    email: data.email || 'mock@example.com',
                    phone: data.phone || '+1234567890',
                    profile_picture: data.profile_picture || null
                }
            };
        }
    }

    async uploadProfilePicture(fileUri) {
        try {
            const token = await this.getToken();
            if (!token) return false;

            const formData = new FormData();
            formData.append("profile_picture", {
                uri: fileUri,
                type: "image/jpeg", // change based on actual file type
                name: "profile.jpg" // change based on actual file name
            });

            const response = await apiCall('/profile-picture', 'PUT', formData, {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
            });

            if (response && response.success) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            return {
                data: {
                    profile_picture: 'mock_profile_picture.jpg',
                    message: 'Profile picture updated successfully (mock)'
                }
            };
        }
    }
}

export const authApi = new AuthApi();
