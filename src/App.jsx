
import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleNumber = (number) => {
    if (waitingForOperand) {
      setDisplay(number);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? number : display + number);
    }
  };

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperator = (nextOperator) => {
    const inputValue = Number(display);

    if (operator && !waitingForOperand) {
      const result = calculate(previousValue, inputValue, operator);
      setDisplay(String(result));
      setPreviousValue(result);
    } else {
      setPreviousValue(inputValue);
    }

    setOperator(nextOperator);
    setWaitingForOperand(true);
  };

  const calculate = (first, second, op) => {
    switch (op) {
      case "+":
        return first + second;
      case "-":
        return first - second;
      case "*":
        return first * second;
      case "/":
        return second === 0 ? "Error" : first / second;
      default:
        return second;
    }
  };

  const handleEqual = () => {
    if (operator === null || previousValue === null) return;

    const result = calculate(
      previousValue,
      Number(display),
      operator
    );

    setDisplay(
      typeof result === "number"
        ? String(Number(result.toFixed(8)))
        : result
    );

    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const clearDisplay = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const deleteNumber = () => {
    if (waitingForOperand) return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1>Calculator</h1>

        <div className="display">{display}</div>

        <div className="buttons">
          <button className="special" onClick={clearDisplay}>AC</button>
          <button className="special" onClick={deleteNumber}>DEL</button>
          <button className="operator" onClick={() => handleOperator("/")}>÷</button>
          <button className="operator" onClick={() => handleOperator("*")}>×</button>

          <button onClick={() => handleNumber("7")}>7</button>
          <button onClick={() => handleNumber("8")}>8</button>
          <button onClick={() => handleNumber("9")}>9</button>
          <button className="operator" onClick={() => handleOperator("-")}>−</button>

          <button onClick={() => handleNumber("4")}>4</button>
          <button onClick={() => handleNumber("5")}>5</button>
          <button onClick={() => handleNumber("6")}>6</button>
          <button className="operator" onClick={() => handleOperator("+")}>+</button>

          <button onClick={() => handleNumber("1")}>1</button>
          <button onClick={() => handleNumber("2")}>2</button>
          <button onClick={() => handleNumber("3")}>3</button>
          <button className="equal" onClick={handleEqual}>=</button>

          <button className="zero" onClick={() => handleNumber("0")}>0</button>
          <button onClick={handleDecimal}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;
