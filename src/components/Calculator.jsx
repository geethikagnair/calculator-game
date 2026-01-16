import { useState } from 'react';

function Calculator() {
  const [display, setDisplay] = useState('');

  const press = (value) => {
    setDisplay(display + value);
  };

  const clearDisplay = () => {
    setDisplay('');
  };

  const calculate = () => {
    try {
      const result = Function('"use strict"; return (' + display + ')')();
      setDisplay(result.toString());
    } catch {
      setDisplay('Error');
    }
  };

  return (
    <div className="text-white">
      <div className="text-center mb-4">
        <h1 className="text-2xl font-semibold tracking-wide mb-1">Calculator</h1>
        <span className="text-xs opacity-70">simple. smart. precise.</span>
      </div>

      <input
        type="text"
        value={display}
        disabled
        className="w-full h-16 rounded-2xl border-none px-4 text-3xl text-right bg-black/35 text-white mb-5 shadow-inner"
      />

      <div className="grid grid-cols-4 gap-3">
        <button onClick={() => press('7')} className="calc-btn">7</button>
        <button onClick={() => press('8')} className="calc-btn">8</button>
        <button onClick={() => press('9')} className="calc-btn">9</button>
        <button onClick={() => press('/')} className="calc-btn-operator">÷</button>

        <button onClick={() => press('4')} className="calc-btn">4</button>
        <button onClick={() => press('5')} className="calc-btn">5</button>
        <button onClick={() => press('6')} className="calc-btn">6</button>
        <button onClick={() => press('*')} className="calc-btn-operator">×</button>

        <button onClick={() => press('1')} className="calc-btn">1</button>
        <button onClick={() => press('2')} className="calc-btn">2</button>
        <button onClick={() => press('3')} className="calc-btn">3</button>
        <button onClick={() => press('-')} className="calc-btn-operator">−</button>

        <button onClick={() => press('0')} className="calc-btn">0</button>
        <button onClick={() => press('.')} className="calc-btn">.</button>
        <button onClick={clearDisplay} className="calc-btn-clear">C</button>
        <button onClick={() => press('+')} className="calc-btn-operator">+</button>

        <button onClick={calculate} className="col-span-4 h-14 rounded-2xl border-none text-2xl font-bold cursor-pointer text-white bg-gradient-to-r from-blue-500 to-cyan-400 shadow-lg transition-all hover:scale-[1.02] active:scale-95">
          =
        </button>
      </div>
    </div>
  );
}

export default Calculator;
