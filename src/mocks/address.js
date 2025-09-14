import axios from "axios";
import { API_URL } from '@env';
import { API_URL_CONFIG } from "../config/env"
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authApi } from "./auth";
// const API_URL_CONFIG = "https://d4dramadresses.com:8000"

class AddressApi {
    async getToken() {
        try {
            return await AsyncStorage.getItem('userToken');
        } catch (error) {
            //console.error("Error getting token:", error);
            return null;
        }
    }

    async getAddress(page, limit) {
        try {
            // const data = {}
            const token = await authApi.getToken();

            console.log("token",token,"page",page,"limit",limit);
            const response = await axios.post(
                `${API_URL_CONFIG}/get-all-address`,
                {page,limit},
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            console.log("response",response)
            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting Address list:", error);
            return false;
        }
    }

    async addAddress(data) {
        try {
            const token = await authApi.getToken();


            const response = await axios.post(
                `${API_URL_CONFIG}/add-new-address`,
                data,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error creating new address:", error);
            return false;
        }
    }

    async updateAddress(data) {
        try {
            const token = await authApi.getToken();
            const response = await axios.post(
                `${API_URL_CONFIG}/update-address`,
                data,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            // console.log(response,"response of update add")
            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error updating address:", error);
        }
    }

    async deleteAddress(data) {
        try {
            const token = await authApi.getToken();
            const response = await axios.post(
                `${API_URL_CONFIG}/delete-address`,
                data,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error deleting address:", error);
            return false;
        }
    }


    async defaultAddress() {
        try {
            const token = await authApi.getToken();
            const data = {}
            const response = await axios.post(
                `${API_URL_CONFIG}/get-default-address`,
                data,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error default address  (get):", error);
            return false;
        }
    }
    async setDefaultAddress(data) {
        try {
            console.log(data, "data in set default address")
            const token = await authApi.getToken();
            
            const response = await axios.post(
                `${API_URL_CONFIG}/set-default-address`,
                data,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error default address (set):", error);
            return false;
        }
    }
}



export const addressApi = new AddressApi();
