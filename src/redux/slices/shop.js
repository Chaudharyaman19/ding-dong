import { createSlice } from '@reduxjs/toolkit';
import { shopApi } from '../../mocks/shop';

const initialState = {
  shop:[],
  shopDetails:{},
  isAuthenticated: false,
  loading: false,
  error: null
};

const shopSlice = createSlice({
  name: 'shop',
  initialState,
  reducers: {
    getShopList: (state, action) => {
      let data = [...action.payload.data]
      state.shop = data;
    },
    getShopDetails: (state, action) => {
      let data = {...action.payload.data}
      state.shopDetails = data;
    }
  }
});

export const {reducer} = shopSlice

export const getShopList = (page = 1, limit = 10) => async (dispatch) =>{

  try {
      
      const result = await shopApi.getShopList(page,limit);
      // console.log("result of shop",result);
      if(result){
          await dispatch(shopSlice.actions.getShopList(result))
          return true
      }
      return false
  } catch (error) {
      console.log(error)
  }
}

export const getShopDetails = (shopId,shopkeeprId) => async (dispatch) =>{  
  try {
    const result = await shopApi.getShopDetails({ shopId,shopkeeprId });
    // console.log("result",result);
    if(result){
      await dispatch(shopSlice.actions.getShopDetails(result))
      return true
    }
    return false
  } catch (error) {
    console.log(error);
  }
}

export default shopSlice

