import axios from "axios";
import { API_URL_CONFIG, apiCall } from '../config/env';

class HomeApi {

    async getExploreMoreList() {
        try {
            // console.log('Home API: Getting explore more list...');
            
            const response = await apiCall('/category/get-active-categories', 'POST');
            // console.log('Home API: Explore more response:', response);

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting home list:", error);
            // Return mock data as fallback
            return {
                data: [
                    { id: '1', name: 'Explore Item 1', image: 'category1.png' },
                    { id: '2', name: 'Explore Item 2', image: 'category2.png' },
                    { id: '3', name: 'Explore Item 3', image: 'category3.png' }
                ]
            };
        }
    }

    async getTrendingList() {
        try {
            // console.log('Home API: Getting trending list...');
            
            const response = await apiCall('/trending/get-trendings-list', 'GET');
            // console.log('Home API: Trending response:', response);

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error fetching trending:", error);
            // Return mock data as fallback
            return {
                data: [
                    { id: '1', name: 'Trending Item 1', image: 'category1.png' },
                    { id: '2', name: 'Trending Item 2', image: 'category2.png' },
                    { id: '3', name: 'Trending Item 3', image: 'category3.png' }
                ]
            };
        }
    }

    async getAllActiveBanner(){
        try {
            // console.log('Home API: Getting active banners...');
            
            const response = await apiCall('/banners/get-all-active-banners', 'POST');
            // console.log('Home API: Banners response:', response);

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error fetching banner:", error);
            // Return mock data as fallback
            return {
                data: [
                    { id: '1', title: 'Banner 1', image: 'banner.png' },
                    { id: '2', title: 'Banner 2', image: 'banner.png' },
                    { id: '3', title: 'Banner 3', image: 'banner.png' }
                ]
            };
        }
    }

    async topCategories(){
        try {
            // console.log('Home API: Getting top categories...');
            
            const params = {
                "category_id": "5f75b913d31224366c655d9f"
            };
            
            const response = await apiCall('/category/get-subcategories-by-id', 'POST', params);
            // console.log('Home API: Top categories response:', response);

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error fetching top categories:", error);
            // Return mock data as fallback
            return {
                data: {
                    sub_categories: [
                        { id: '1', name: 'Top Category 1', image: 'category1.png' },
                        { id: '2', name: 'Top Category 2', image: 'category2.png' },
                        { id: '3', name: 'Top Category 3', image: 'category3.png' }
                    ]
                }
            };
        }
    }

    async getGeneralSettings(){
        try {
            // console.log('Home API: Getting general settings...');
            
            const response = await apiCall('/general_settings/get-general-settings-mobile', 'GET');
            // console.log('Home API: General settings response:', response);

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error fetching general settings:", error);
            // Return mock data as fallback
            return {
                data: {
                    app_name: 'Ding Dong',
                    app_version: '1.0.0',
                    maintenance_mode: false
                }
            };
        }
    }
}

export const homeApi = new HomeApi();
