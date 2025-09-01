import React from "react";
import { useState } from "react";

function Usestateeg() {
  const [searchterm, setsearchterm] = useState("");
  const handleChange = (event) => {
    setsearchterm(event.target.value);
  };
  return (
    <div>
      <label htmlFor="search">Search:</label>
      <input id="search" type="text" onChange={handleChange}></input>
      <p>Searching for :{searchterm}</p>
    </div>
  );
}

export default Usestateeg;
