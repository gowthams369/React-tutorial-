import React, { useEffect, useRef, useState } from "react";

function Userefhook() {
  const [value, setValue] = useState(0);
  const count = useRef(0);
  useEffect(() => {
    count.current = count.current + 1;
  });

  function increment() {
    setValue((perv) => perv + 1);
  }
  function decrement() {
    setValue((perv) => perv - 1);
  }

  return (
    <div>
      <h1>Use ref</h1>
      <button onClick={increment}>increment</button>
      <h2>Count :{value}</h2>
      <button onClick={decrement}>decrement</button>
      <h1>Rendered count:{count.current}</h1>
    </div>
  );
}

export default Userefhook;

// useref is a hook that allow us to cretae mutable variables which will not rereneer component
// use ref also used to acess dom elements
