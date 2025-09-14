import { createSlice } from '@reduxjs/toolkit';
import { addressApi } from '../../mocks/address';

const initialState = {
  address:[],
  defaultAddress:[],
  selectedAddress: null,
  isAuthenticated: false,
  loading: false,
  error: null
};

const addressSlice = createSlice({
  name: 'address',
  initialState,
  reducers: {
    getAddressList: (state, action) => {
      let data = [...action.payload.data]
      state.address = data;
    },
    getDefaultAddress: (state, action) => {
      let data = [...action.payload.data]
      state.defaultAddress = data;
    },
    setSelectedAddress: (state, action) => {
      state.selectedAddress = action.payload;
    }
  }
});

export const {reducer} = addressSlice
export const { setSelectedAddress } = addressSlice.actions

export const getAddressList = (page = 1, limit = 10) => async (dispatch) =>{
  try {
      const result = await addressApi.getAddress(page,limit);
      if(result){
          await dispatch(addressSlice.actions.getAddressList(result));
          return true;
      }
      return false;
  } catch (error) {
      console.log(error);
  }
}

export const getDefaultAddress = () => async (dispatch) =>{  
  try {
    const result = await addressApi.defaultAddress();
    if(result){
      await dispatch(addressSlice.actions.getDefaultAddress(result))
      return true
    }
    return false
  } catch (error) {
    console.log(error);
  }
}

export default addressSlice

