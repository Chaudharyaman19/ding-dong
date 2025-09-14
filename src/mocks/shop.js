import axios from "axios";
import { API_URL } from '@env';
import { API_URL_CONFIG } from '../config/env';
// const API_URL_CONFIG = "https://d4dramadresses.com:8000";

class ShopApi {

    async getShopList(page = 1, perPage = 10) {
    
        try {
            const payload = {
                "page": 1,
                "perPage": 10
              };
// console.log(`${API_URL_CONFIG}/shop/get-shoplis`, payload , "payload")
            const response = await axios.post(`${API_URL_CONFIG}/shop/get-shoplist`,payload);
            console.log("response",response);

            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting shop list:", error);
            return false;
        }
    }

    async getShopDetails({ shopId, shopkeeprId, lat, long }) {
        try {
            // Only include defined fields in the payload
            const payload = {};
            if (shopId) payload.shopId = shopId;
            if (shopkeeprId) payload.shopkeeprId = shopkeeprId;
            if (lat) payload.lat = lat;
            if (long) payload.long = long;

            console.log('getShopDetails payload:', payload);

            const response = await axios.post(
                `${API_URL_CONFIG}/shop/get-shopdetails`,
                payload
            );

            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error fetching shop:", error);
            return false;
        }
    }

}

export const shopApi = new ShopApi();
