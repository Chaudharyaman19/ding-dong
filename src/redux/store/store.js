import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './rootReducer';

// Configure store with root reducer
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;


