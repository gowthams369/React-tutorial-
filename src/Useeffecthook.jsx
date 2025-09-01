import React, { useEffect, useState } from "react";

function Useeffecthook() {
  const [count, setcount] = useState(0);
  useEffect(() => {
    setTimeout(() => {
      setcount((count) => count + 1);
    }, 2000);
  }, [count]);
  return (
    <div>
      <h1>Use Effect</h1>
      <h1>I'have Run {count} times!</h1>
    </div>
  );
}

export default Useeffecthook;
