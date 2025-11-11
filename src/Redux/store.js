import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice.js";

const store = configureStore({
  reducer: {
    //the states
    counter: counterReducer,
    //example another
    userInfo: counterReducer,
  },
});

export default store;
