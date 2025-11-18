import React, { useState } from "react";
import "./__styles/Home.css";

const Home = () => {
  const [state, setState] = useState("Vishvendra");
  const onButtonClick = (name) => {
    setState(`The button was clicked by ${name}`);
  };
  return (
    <div>
      <h1>Welcome to Hemant and Sheethal First application</h1>
      <button onClick={() => onButtonClick("Hemant")}>Hemant</button>
      <button onClick={() => onButtonClick("Sheethal")}>Sheethal</button>
      <h2>{state}</h2>
    </div>
  );
};

export default Home;
