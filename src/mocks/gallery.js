import axios from "axios";
// import { API_URL } from '@env';
// const API_URL_CONFIG = "https://d4dramadresses.com:8000"
import { API_URL_CONFIG } from "../config/env"

class GalleryApi {

    async getGalleryList(page,perPage) {
        try {
            const payload = {
                page:page,
                perPage:perPage
            };

            const response = await axios.post(
                `${API_URL_CONFIG}/participant/get-participant-list`,
                payload,{
                    headers: {
                        'Content-Type': 'application/json',
                    }
                }
            );

            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting gallery list:", error);
            return false;
        }
    }

    async getShopDetails({ shopId, shopkeeprId, lat, long }) {
        try {
            const payload = {
                shopId,
                shopkeeprId,
                lat,
                long
            };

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

    export const galleryApi = new GalleryApi();
