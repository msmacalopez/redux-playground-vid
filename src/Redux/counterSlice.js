import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  // initialState: {
  //   count: 0,
  // },
  reducers: {
    increase: (state, action) => {
      state.count = state.count + 1;
    },
    decrease: (state, action) => {
      state.count = state.count - 1;
    },
  },
});

//reducer: is the state "count", like initialState
//actions: are the functions
const { reducer, actions } = counterSlice;

export const { increase, decrease } = actions;

export default reducer; //imported in Store as "counterReducer"
