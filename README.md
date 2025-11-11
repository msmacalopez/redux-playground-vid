# Install:

npm install @reduxjs/toolkit // helps to create our store
npm install react-redux //agent to use redux in react, connecting tool

### Incomplete set up for store

import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
reducer: {},
});

export default store;

### Do the slice:

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
count: 0,
};

const counterSlice = createSlice({
name: "counter",
initialState,
// initialState: {
// count: 0,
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

### Wrap the APP in main.jsx with Provider (react-redux)

import { Provider } from "react-redux";
import store from "./Redux/store.js";

<Provider store={store}>
    <App />
</Provider>

### Create specific Slice file (done)

### Add the Slice to the Store (done)

import counterReducer from "./counterSlice.js";

const store = configureStore({
reducer: {
counter:counterReducer, //Added
},
});

### Create an Action file to dispatch the slice action

### Call the Action from the component - read data in Display.jsx:

-> # use useSelector where the data is needed

import { useSelector } from "react-redux";

export default function Display() {
const c = useSelector((state) => state.counter);
return <h1>Display: {c.count}</h1>;
}

### useDispatch() to update the state:

-> In App.jsx:

import { useDispatch } from "react-redux";
import { decrease, increase } from "./Redux/counterSlice.js";

function App() {
// const [count, setCount] = useState(0);

const dispatch = useDispatch();

const incrFx = () => {
dispatch(
//import first, then:
increase()
);
};

const descFx = () => {
dispatch(
//import first, then:
decrease()
);
};

return (
<>
<Display />

<div className="card">
<button onClick={incrFx}>+</button>
<button onClick={descFx}>-</button>
</div>
</>
);
}

export default App;

## Data Flow:
