import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './usersSlice';
import authReducer from './authSlice';
import todoReducer from './todoSlice';

const store = configureStore({
  reducer:{
    users: usersReducer,
    auth : authReducer,  // assuming you have an authSlice.js for authentication
    todo : todoReducer, // assuming you have a todoSlice.js for todo management
  }
});

export default store;