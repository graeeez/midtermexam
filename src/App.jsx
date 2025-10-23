import React, { useState } from "react";
import "./App.css";

// Display Component Function
function Display({ value }) {
  return (
    <input
      className="display"
      type="text"
      value={value}
      disabled
    />
  );
}

// Button Component Function
function Button({ label, className = "", onClick }) {
  return (
    <button className={className} onClick={() => onClick(label)}>
      {label}
    </button>
  );
}

export default function App() {
  const [value, setValue] = useState("");

  const handleClick = (label) => {
    const messages = {
      "1": "Being On Time",
      "2": "Making An Effort",
      "3": "Being High Energy",
      "4": "Having A Positive Attitude",
      "5": "Being Passionate",
      "6": "Using Good Body Language",
      "7": "Being Coachable",
      "8": "Doing A Little Extra",
      "9": "Being Prepared",
      "0": "Having A Strong Work Ethic",
      NAME: "GRACIELLA PASTORAL",
      SUBJ: "C-PCIT9",
    };

    setValue(messages[label] || label);
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">GRACIELLA PASTORAL - IT3A</h1>
        <Display value={value || "10 Things That Require Zero Talent"} />
        <div className="buttons">
          <Button label="7" onClick={handleClick} />
          <Button label="8" onClick={handleClick} />
          <Button label="9" onClick={handleClick} />

          <Button label="4" onClick={handleClick} />
          <Button label="5" onClick={handleClick} />
          <Button label="6" onClick={handleClick} />

          <Button label="1" onClick={handleClick} />
          <Button label="2" onClick={handleClick} />
          <Button label="3" onClick={handleClick} />

          <Button label="NAME" onClick={handleClick} />
          <Button label="0" onClick={handleClick} />
          <Button label="SUBJ" onClick={handleClick} />
        </div>
      </div>
    </div>
  );
}
