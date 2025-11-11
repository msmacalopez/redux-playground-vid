import React from "react";
import { useSelector } from "react-redux";

//export default function Display({ count }) {
export default function Display() {
  const { count } = useSelector((state) => state.counter);
  return <h1>Display: {count}</h1>;
}
