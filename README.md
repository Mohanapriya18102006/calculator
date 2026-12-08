# Ex04 Simple Calculator - React Project
## Date:08-12-2026
## Name : MOHANA PRIYA R
## Reg No : 212224220065

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
## App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.calculator {
  width: 350px;
  background: #222;
  padding: 25px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

h1 {
  color: white;
  text-align: center;
  margin-bottom: 20px;
}

.display {
  width: 100%;
  height: 75px;
  background: #eee;
  border-radius: 10px;
  margin-bottom: 20px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 15px;
  font-size: 30px;
  overflow: hidden;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 60px;
  border: none;
  border-radius: 10px;
  font-size: 22px;
  font-weight: bold;
  cursor: pointer;
  background: #444;
  color: white;
}

button:hover {
  background: #666;
}

.special {
  background: #e09b35;
}

.operator {
  background: #667eea;
}

.equal {
  background: #27ae60;
  grid-row: span 2;
  height: auto;
}

.zero {
  grid-column: span 2;
}
```
## App.jsx
```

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
```



## OUTPUT

![alt text](<Screenshot 2026-12-08 153200.png>)

![alt text](<Screenshot 2026-12-08 153239.png>)


## RESULT
The program for developing a simple calculator in React.js is executed successfully.