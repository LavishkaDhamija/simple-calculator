import { useState } from 'react';
import './App.css';

export default function App() {
  const [display, setDisplay] = useState('0');

  const handleNumber = (num) => {
    if (display === '0') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op) => {
    setDisplay(display + op);
  };

  const handleEquals = () => {
    try {
      const result = eval(display);
      setDisplay(String(result));
    } catch (error) {
      setDisplay('Error');
    }
  };

  const handleClear = () => {
    setDisplay('0');
  };

  return (
    <div className="container">
      <div className="calculator">
        <h2 className="title">Calculator</h2>
        
        <div className="display">{display}</div>
        
        <div className="button-grid">
          {/* Row 1 */}
          <button className="clear-button" onClick={handleClear}>C</button>
          <button className="operator-button" onClick={() => handleOperator('/')}>/</button>
          <button className="operator-button" onClick={() => handleOperator('*')}>×</button>
          <button className="operator-button" onClick={() => handleOperator('-')}>−</button>
          
          {/* Row 2 */}
          <button className="number-button" onClick={() => handleNumber('7')}>7</button>
          <button className="number-button" onClick={() => handleNumber('8')}>8</button>
          <button className="number-button" onClick={() => handleNumber('9')}>9</button>
          <button className="operator-button" onClick={() => handleOperator('+')}>+</button>
          
          {/* Row 3 */}
          <button className="number-button" onClick={() => handleNumber('4')}>4</button>
          <button className="number-button" onClick={() => handleNumber('5')}>5</button>
          <button className="number-button" onClick={() => handleNumber('6')}>6</button>
          <button className="equals-button" onClick={handleEquals}>=</button>
          
          {/* Row 4 */}
          <button className="number-button" onClick={() => handleNumber('1')}>1</button>
          <button className="number-button" onClick={() => handleNumber('2')}>2</button>
          <button className="number-button" onClick={() => handleNumber('3')}>3</button>
          
          {/* Row 5 */}
          <button className="number-button" onClick={() => handleNumber('0')}>0</button>
          <button className="number-button" onClick={() => handleNumber('.')}>.</button>
        </div>
      </div>
    </div>
  );
}