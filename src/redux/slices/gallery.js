import { createSlice } from '@reduxjs/toolkit';
import { galleryApi } from '../../mocks/gallery';

const initialState = {
  gallery:[],
  isAuthenticated: false,
  loading: false,
  error: null
};

const gallerySlice = createSlice({
  name: 'gallery',
  initialState,
  reducers: {
    getGalleryList: (state, action) => {
      let data = [...action.payload.data]
      state.gallery = data;
    },
  }
});

export const {reducer} = gallerySlice

export const getGalleryList = (page = 1, limit = 10) => async (dispatch) =>{

  try {
      
      const result = await galleryApi.getGalleryList(page, limit);
      if(result){
          await dispatch(gallerySlice.actions.getGalleryList(result))
          return true
      }
      return false
  } catch (error) {
      console.log(error)
  }
}

export default gallerySlice

