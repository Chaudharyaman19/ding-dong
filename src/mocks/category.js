import axios from "axios";
import { API_URL_CONFIG, apiCall } from '../config/env';

class CategoryApi {

    async getActiveCategories() {
        try {

            const response = await apiCall('/category/get-active-categories', 'POST');

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting active categories:", error);
            throw error;
        }
    }

    async getActiveSubCategories(lmt = "all") {
        try {

            const payload = { lmt };
            const response = await apiCall('/category/get-active-sub-categories', 'POST', payload);

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting active sub-categories:", error);
            throw error;
        }
    }

    async getCategoriesSubcategories() {
        try {

            const response = await apiCall('/category/get-categories-subcategories', 'POST');

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting categories and sub-categories:", error);
            throw error;
        }
    }

    async getSubcategoriesById(categoryId) {
        try {

            const payload = { category_id: categoryId };
            const response = await apiCall('/category/get-subcategories-by-id', 'POST', payload);

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting sub-categories by ID:", error);
            throw error;
        }
    }

    async getCategory(page = 1, perPage = 10) {
        try {

            const payload = { page, perPage };
            const response = await apiCall('/product/get-products', 'POST', payload);

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting product list:", error);
            throw error;
        }
    }

    async getSubCategory({ shopId, shopkeeprId, lat, long }) {
        try {

            const payload = { shopId, shopkeeprId, lat, long };
            const response = await apiCall('/shop/get-shopdetails', 'POST', payload);

            if (response && response.data) {
                return response;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error fetching shop:", error);
            throw error;
        }
    }
}

export const categoryApi = new CategoryApi();

// Mock categories data
export const categories = [
    {
        _id: "5f75b913d31224366c655d9f",
        categoryTitle: "Fancy Dress",
        subCategories: [
            { _id: "5f76af0f61122d142222434a", name: "Superhero" },
            { _id: "5f76af4a61122d142222434b", name: "Princess" }
        ]
    },
    // Add more categories as needed
];

// Single export for getCategories
export const getCategories = () => Promise.resolve(categories);
