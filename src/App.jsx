
import { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);
  const [history, setHistory] = useState('');

  function inputNumber(number) {
    if (display === 'Error' || waitingForSecond) {
      setDisplay(number);
      setWaitingForSecond(false);
    } else {
      setDisplay(display === '0' ? number : display + number);
    }
  }

  function chooseOperator(selectedOperator) {
    const currentNumber = Number(display);

    if (display === 'Error') return;

    if (operator !== null && !waitingForSecond) {
      const result = calculate(firstNumber, currentNumber, operator);

      if (result === null) {
        setDisplay('Error');
        setHistory('Cannot divide by zero');
        setFirstNumber(null);
        setOperator(null);
        return;
      }

      setFirstNumber(result);
      setDisplay(String(result));
    } else {
      setFirstNumber(currentNumber);
    }

    setOperator(selectedOperator);
    setHistory(`${display} ${selectedOperator}`);
    setWaitingForSecond(true);
  }

  function calculate(a, b, operation) {
    switch (operation) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return b === 0 ? null : a / b;
      default:
        return b;
    }
  }

  function handleEquals() {
    if (operator === null || firstNumber === null ||
        waitingForSecond) return;

    const secondNumber = Number(display);
    const result = calculate(firstNumber, secondNumber, operator);

    setHistory(`${firstNumber} ${operator} ${secondNumber} =`);

    if (result === null) {
      setDisplay('Error');
      setHistory('Cannot divide by zero');
    } else {
      setDisplay(String(Number(result.toPrecision(12))));
    }

    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecond(true);
  }

  function clearCalculator() {
    setDisplay('0');
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecond(false);
    setHistory('');
  }

  function handleButton(value) {
    if (/^[0-9]$/.test(value)) {
      inputNumber(value);
    } else if (['+', '-', '*', '/'].includes(value)) {
      chooseOperator(value);
    } else if (value === '=') {
      handleEquals();
    } else if (value === 'C') {
      clearCalculator();
    }
  }

  const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    'C', '0', '=', '+'
  ];

  return (
    <main className="calculator-page">
      <header className="page-header">
        <p className="eyebrow">CN5006 · WEEK 11</p>
        <h1>Mathematical Function Calculator</h1>
        <p>Addition, Subtraction, Multiplication & Division</p>
      </header>

      <section className="calculator" aria-label="Calculator">
        <div className="calculator-top">
          <span>CALCULATOR</span>
          <span className="status">READY</span>
        </div>

        <div className="calculator-display" aria-live="polite">
          <div className="history">{history || '\u00A0'}</div>
          <div className="result">{display}</div>
        </div>

        <div className="button-grid">
          {buttons.map((button) => (
            <button
              key={button}
              type="button"
              onClick={() => handleButton(button)}
              className={
                button === '=' ? 'equals' :
                button === 'C' ? 'clear' :
                ['+', '-', '*', '/'].includes(button)
                  ? 'operator' : 'number'
              }
            >
              {button}
            </button>
          ))}
        </div>

        <p className="calculator-footer">
          FOUR OPERATIONS · REAL-TIME RESULTS
        </p>
      </section>

      <footer className="page-footer">
        University of East London · CN5006
      </footer>
    </main>
  );
}

export default App;
