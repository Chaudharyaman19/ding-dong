import axios from 'axios';
import {API_URL} from '@env';
import {API_URL_CONFIG} from '../config/env';
import {authApi} from './auth';
// const API_URL_CONFIG = "https://d4dramadresses.com:8000";

class OrderApi {
  async getOrder(page = 1, perPage = 10) {
    try {
      const payload = {
        page,
        perPage,
      };

      const response = await axios.post(
        `${API_URL_CONFIG}/product/get-products`,
        payload,
      );

      if (response.status === 200) {
        return response.data;
      } else {
        return false;
      }
    } catch (error) {
      //console.error("Error getting product list:", error);
      return false;
    }
  }

  async addOrder({shopId, shopkeeprId, lat, long}) {
    try {
      const payload = {
        shopId,
        shopkeeprId,
        lat,
        long,
      };

      const response = await axios.post(
        `${API_URL_CONFIG}/shop/get-shopdetails`,
        payload,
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

  async placeOrder({orderData}) {
    try {
      const token = await authApi.getToken();
      // console.log("Cart API token (addToCart):", token); // Log token
      if (!token) throw new Error('No auth token');
      const payload = {
        orderData,
      };

      const response = await axios.post(
        `${API_URL_CONFIG}/order/place-order`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );
      if (response.status === 200) {
        return response.data;
      } else {
        return response.data;
      }
    } catch (error) {
      //console.error("Error placing order:", error.response.data);
      return error.response.data;
    }
  }

  async updateOrderStatus(statusData) {
    try {
      const token = await authApi.getToken();
      // console.log("Cart API token (addToCart):", token); // Log token
      if (!token) throw new Error('No auth token');

      const response = await axios.post(
        `${API_URL_CONFIG}/order/update-order-status`,
        statusData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );
      if (response.status === 200) {
        return response.data;
      } else {
        return false;
      }
    } catch (error) {
      //console.error("Error placing order:", error);
      if (error.response) {
        //console.error("Backend error response (placeOrder):", error.response.data);
      }
      return false;
    }
  }

  async getUserOrders(page = 1, perPage = 10,status) {
    try {
      const token = await authApi.getToken();
      // console.log("Cart API token (addToCart):", token); // Log token
      if (!token) throw new Error('No auth token');

      // console.log("payload------------", statusData)
      const response = await axios.post(
        `${API_URL_CONFIG}/order/get-current-orders-of-customers`,
        {
          page,
          perPage,
          orderStatus: status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );
      if (response.status === 200) {
        console.log('response.data', response.data);
        return response.data;
      } else {
        return false;
      }
    } catch (error) {
      //console.error("Error getting user orders:", error);
      if (error.response) {
        //console.error("Backend error response (getUserOrders):", error.response.data);
      }
      return false;
    }
  }
}
export const orderApi = new OrderApi();
