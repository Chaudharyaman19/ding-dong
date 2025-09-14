import axios from 'axios';
import {API_URL_CONFIG} from '../config/env';
import {authApi} from './auth';
// const API_URL_CONFIG = "https://d4dramadresses.com:8000"

class CartApi {
  async getCart(page = 1, perPage = 10) {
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
      // //console.error("Error getting product list:", error);
      return false;
    }
  }

  // New addToCart for /cart/add-to-cart
  async addToCart({
    shopkeeperId,
    merchantShopId,
    productId,
    quantity = 1,
    productNotes = '',
    addons = [],
    rentalStartDateTime,
    rentalEndDateTime,
  }) {
    try {
      const token = await authApi.getToken();
      if (!token) throw new Error('No auth token');
      const payload = {
        shopkeeperId,
        merchantShopId,
        productId,
        quantity,
        productNotes,
        addons,
      };
      const response = await axios.post(
        `${API_URL_CONFIG}/cart/add-to-cart`,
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
      // //console.error("Error adding to cart:", error);
      if (error.response) {
        // //console.error("Backend error response (addToCart):", error.response.data);
      }
      return error?.response?.data;
    }
  }

  // Optionally, a method to get cart count (mocked for now)
  async getCartCount() {
    // This should call an API endpoint that returns the cart count
    // For now, return a mock value
    return 1;
  }

  // New: Get cart by user ID
  async getCartByUserId() {
    try {
      const token = await authApi.getToken();
      if (!token) throw new Error('No auth token');
      const response = await axios.post(
        `${API_URL_CONFIG}/cart/get-cart-by-user-id`,
        {},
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
      //console.error("Error getting cart by user id:", error);
      if (error.response) {
        //console.error("Backend error response (getCartByUserId):", error.response.data);
      }
      return false;
    }
  }

  // Update cart item quantity
  async updateCartQuantity({cartId, quantity}) {
    try {
      const token = await authApi.getToken();
      const response = await axios.post(
        `${API_URL_CONFIG}/cart/update-cart-quantity`,
        {cartId, quantity: Number(quantity)},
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
      //console.error("Error updating cart quantity:", error);
      if (error.response) {
        //console.error("Backend error response (updateCartQuantity):", error.response.data);
      }
      return error?.response?.data;
    }
  }

  // Delete product from cart
  async deleteProductFromCart({cartId}) {
    try {
      const token = await authApi.getToken();
      if (!token) throw new Error('No auth token');
      const payload = {cartId};
      const response = await axios.post(
        `${API_URL_CONFIG}/cart/delete-product-from-cart`,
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
        return false;
      }
    } catch (error) {
      //console.error("Error deleting product from cart:", error);
      if (error.response) {
        //console.error("Backend error response (deleteProductFromCart):", error.response.data);
      }
      return false;
    }
  }

  // Update cart rental start and end dates
  async updateCartRentalDates({
    cartId,
    rentalStartDateTime,
    rentalEndDateTime,
  }) {
    try {
      const token = await authApi.getToken();
      if (!token) throw new Error('No auth token');
      const payload = {
        cartId,
        rentalStartDateTime,
        rentalEndDateTime,
      };
      const response = await axios.post(
        `${API_URL_CONFIG}/cart/update-cart-rental-startend-date`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );
      if (response.status === 200) {
        // console.log('Cart rental dates updated successfully:', response.data);
        return response.data;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Error updating cart rental dates:', error);
      if (error.response) {
        console.error(
          'Backend error response (updateCartRentalDates):',
          error.response.data,
        );
      }
      return error?.response?.data;
    }
  }
}

export const cartApi = new CartApi();
