import { createSlice } from '@reduxjs/toolkit';
import { homeApi } from '../../mocks/home';


const initialState = {
  exploreMore:[],
  trending:[],
  banner:[],
  topCategories:[],
  generalSettings:{},
  isAuthenticated: false,
  loading: false,
  error: null
};

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    getExploreMoreList: (state, action) => {
      let data = [...action.payload.data]
      state.exploreMore = data;
    },
    getTrendingList: (state, action) => {
      let data = [...action.payload.data]
      state.trending = data;
    },
    getAllActiveBanner: (state, action) => {
      let data = [...action.payload.data]
      state.banner = data;
    },
    getTopCategories: (state, action) => {
      let data = [...action.payload.data.sub_categories]
      state.topCategories = data;
    },
    getGeneralSettings: (state, action) => {
      let data = {...action.payload.data}
      state.generalSettings = data;
    },
  }
});

export const {reducer} = homeSlice

export const getExploreMoreList = () => async (dispatch) =>{

  try {
      
      const result = await homeApi.getExploreMoreList();
  
      if(result){
          await dispatch(homeSlice.actions.getExploreMoreList(result))
          return true
      }
      return false
  } catch (error) {
      console.log(error)
  }
}

export const getTrendingList = () => async (dispatch) =>{
  try {
    const result = await homeApi.getTrendingList();
    if(result){
      await dispatch(homeSlice.actions.getTrendingList(result))
      return true
    }
    return false
  } catch (error) {
    console.log(error)
  }
}   

export const getAllActiveBanner = () => async (dispatch) =>{    
  try {
    const result = await homeApi.getAllActiveBanner();
    if(result){
      await dispatch(homeSlice.actions.getAllActiveBanner(result))
      return true
    }
    return false
  } catch (error) {
    console.log(error)
  }
}

export const getTopCategories = () => async (dispatch) =>{
  try {
    const result = await homeApi.topCategories();
    if(result){
      await dispatch(homeSlice.actions.getTopCategories(result))
      return true
    }
    return false
  } catch (error) {
    console.log(error)
  }
}

export const getGeneralSettings = () => async (dispatch) =>{
  try {
    const result = await homeApi.getGeneralSettings();
    console.log(result,'result');
    if(result){
      await dispatch(homeSlice.actions.getGeneralSettings(result))
      return true
    }
    return false
  } catch (error) {
    console.log(error)
  }
}

export default homeSlice

