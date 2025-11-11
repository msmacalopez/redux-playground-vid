import { useState } from "react";
import "./App.css";
import Display from "./Display.jsx";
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
        {/* <button onClick={() => setCount((count) => count + 1)}>+</button> */}
        <button onClick={incrFx}>+</button>
        {/* <button onClick={() => setCount((count) => count - 1)}>-</button> */}
        <button onClick={descFx}>-</button>
      </div>
    </>
  );
}

export default App;
