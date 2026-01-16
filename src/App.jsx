import { useState } from 'react';
import Calculator from './components/Calculator';
import MathGame from './components/MathGame';
import { Calculator as CalcIcon, Gamepad2 } from 'lucide-react';

function App() {
  const [mode, setMode] = useState('calculator');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-rose-500">
      <div className="w-[320px] p-6 rounded-3xl bg-white/10 backdrop-blur-lg shadow-2xl">
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setMode('calculator')}
            className={`flex-1 py-3 px-4 rounded-2xl font-medium transition-all flex items-center justify-center gap-2 ${
              mode === 'calculator'
                ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <CalcIcon size={18} />
            Calculator
          </button>
          <button
            onClick={() => setMode('game')}
            className={`flex-1 py-3 px-4 rounded-2xl font-medium transition-all flex items-center justify-center gap-2 ${
              mode === 'game'
                ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <Gamepad2 size={18} />
            Game
          </button>
        </div>

        {mode === 'calculator' ? <Calculator /> : <MathGame />}
      </div>
    </div>
  );
}

export default App;
