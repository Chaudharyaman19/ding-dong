import { createSlice } from '@reduxjs/toolkit';
import { authApi } from '../../mocks/auth';

const initialState = {
  user:{},
  isAuthenticated: false,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    getUser: (state, action) => {
      let data = {...action.payload.data}
      state.user = data;
    },
  }
});

export const {reducer} = authSlice

export const getUser = () => async (dispatch) =>{

  try {
      
      const result = await authApi.getUserDetails();
      if(result){
          await dispatch(authSlice.actions.getUser(result))
          return true
      }
      return false
  } catch (error) {
      console.log(error)
  }
}

export default authSlice

