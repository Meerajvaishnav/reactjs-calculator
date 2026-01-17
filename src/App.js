import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");
  const [num1, setNum1] = useState(null);
  const [operator, setOperator] = useState(null);

  const handleNumber = (val) => setDisplay(display + val);

  const handleOperator = (op) => {
    if (display === "") return;
    setNum1(parseFloat(display));
    setOperator(op);
    setDisplay("");
  };

  const calculate = () => {
    const num2 = parseFloat(display);
    let result = 0;

    switch (operator) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "/":
        result = num2 === 0 ? "Error" : num1 / num2;
        break;
      default:
        return;
    }

    setDisplay(result.toString());
    setNum1(null);
    setOperator(null);
  };

  const clear = () => {
    setDisplay("");
    setNum1(null);
    setOperator(null);
  };

  return (
    <div className="calculator">
      <h2>Normal Calculator</h2>
      <input value={display} readOnly />

      <div className="buttons">
        <button onClick={clear}>C</button>
        <button onClick={() => handleOperator("/")}>÷</button>
        <button onClick={() => handleOperator("*")}>×</button>
        <button onClick={() => handleOperator("-")}>−</button>

        <button onClick={() => handleNumber("7")}>7</button>
        <button onClick={() => handleNumber("8")}>8</button>
        <button onClick={() => handleNumber("9")}>9</button>
        <button onClick={() => handleOperator("+")}>+</button>

        <button onClick={() => handleNumber("4")}>4</button>
        <button onClick={() => handleNumber("5")}>5</button>
        <button onClick={() => handleNumber("6")}>6</button>

        <button onClick={() => handleNumber("1")}>1</button>
        <button onClick={() => handleNumber("2")}>2</button>
        <button onClick={() => handleNumber("3")}>3</button>

        <button onClick={() => handleNumber("0")}>0</button>
        <button onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default App;
