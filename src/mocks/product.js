import axios from "axios";
import { API_URL_CONFIG } from '../config/env';

// const API_URL_CONFIG = "https://d4dramadresses.com:8000";

// Mock product data for testing age filter
export const mockProducts = [
  {
    _id: '1',
    title: 'Baby Dress 0-2M',
    ageRange: '0 - 2 M',
    price: 100,
    oldPrice: 120,
    productSoldIndividually: '0',
    mainImage: '',
    location: 'Mumbai',
    rating: 4.5,
    reviews: 10,
  },
  {
    _id: '2',
    title: 'Toddler Dress 2-4M',
    ageRange: '2 - 4 M',
    price: 150,
    oldPrice: 180,
    productSoldIndividually: '0',
    mainImage: '',
    location: 'Delhi',
    rating: 4.0,
    reviews: 8,
  },
  {
    _id: '3',
    title: 'Infant Dress 4-6M',
    ageRange: '4 - 6 M',
    price: 200,
    oldPrice: 250,
    productSoldIndividually: '1',
    mainImage: '',
    location: 'Bangalore',
    rating: 4.8,
    reviews: 15,
  },
  {
    _id: '4',
    title: 'Kids Dress 6-8M',
    ageRange: '6 - 8 M',
    price: 220,
    oldPrice: 270,
    productSoldIndividually: '1',
    mainImage: '',
    location: 'Chennai',
    rating: 4.2,
    reviews: 12,
  },
];

class ProductApi {

    async getProductList(data) {
        console.log("Product API: Getting product list with data:", data);
        // For testing, return mock data instead of API
        if (data && data.useMock) {
            return { allData: mockProducts };
        }
        try {
            const response = await axios.post(
                `${API_URL_CONFIG}/product/get-products`,
                data
            );


            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
          //console.error("Error getting product list:", error?.response?.data || error.message);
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

    async getProductById(productId) {
        try {
            const response = await axios.post(
                `${API_URL_CONFIG}/product/get-product-by-id`,
                { productId }
            );
            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting product by id:", error);
            return false;
        }
    }

    async getSimiliarProductList(data) {
        try {
            const response = await axios.post(
                `${API_URL_CONFIG}/product/search-product-and-shop`,
                data
            );
            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting similiar product list:", error);
            return false;
        }
    }

}

export const productApi = new ProductApi();
