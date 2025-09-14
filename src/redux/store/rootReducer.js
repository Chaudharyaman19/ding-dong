import {combineReducers} from '@reduxjs/toolkit'
import {reducer as authReducer} from '../slices/auth'
import {reducer as galleryReducer} from '../slices/gallery'
import {reducer as shopReducer} from '../slices/shop'
import {reducer as homeReducer} from '../slices/home'
import {reducer as addressReducer} from '../slices/address'
// import {reducer as productReducer} from "../slices/product"
import categoryReducer from '../slices/category'
import wishlistReducer from '../slices/wishlist'
import productReducer from '../slices/product'
import cartReducer from '../slices/cart'

// console.log('🔧 [RootReducer] Wishlist reducer imported:', wishlistReducer);
// console.log('🔧 [RootReducer] Product reducer imported:', productReducer);

const rootReducer = combineReducers({
      auth:authReducer,
      gallery:galleryReducer,
      shop:shopReducer,
      home:homeReducer,
      address:addressReducer,
      category:categoryReducer,
      wishlist:wishlistReducer,
      product:productReducer,
      cart:cartReducer

});

// console.log('🔧 [RootReducer] Root reducer created with keys:', Object.keys(rootReducer));

export { rootReducer };