import { useState, useEffect } from 'react';
import { Trophy, Star, Zap } from 'lucide-react';

function MathGame() {
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [streak, setStreak] = useState(0);

  const generateQuestion = () => {
    const operations = ['+', '-', '*'];
    const operation = operations[Math.floor(Math.random() * operations.length)];

    let num1, num2, answer;

    if (operation === '+') {
      num1 = Math.floor(Math.random() * 50) + 1;
      num2 = Math.floor(Math.random() * 50) + 1;
      answer = num1 + num2;
    } else if (operation === '-') {
      num1 = Math.floor(Math.random() * 50) + 20;
      num2 = Math.floor(Math.random() * num1);
      answer = num1 - num2;
    } else {
      num1 = Math.floor(Math.random() * 12) + 1;
      num2 = Math.floor(Math.random() * 12) + 1;
      answer = num1 * num2;
    }

    setQuestion({ num1, num2, operation, answer });
    setUserAnswer('');
    setFeedback('');
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const checkAnswer = () => {
    if (userAnswer === '') return;

    const correct = parseInt(userAnswer) === question.answer;

    if (correct) {
      setScore(score + 10);
      setStreak(streak + 1);
      setFeedback('correct');
      setTimeout(() => {
        generateQuestion();
      }, 800);
    } else {
      setStreak(0);
      setFeedback('wrong');
      setTimeout(() => {
        setFeedback('');
      }, 1000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      checkAnswer();
    }
  };

  const getOperatorSymbol = (op) => {
    if (op === '*') return '×';
    if (op === '/') return '÷';
    return op;
  };

  return (
    <div className="text-white">
      <div className="text-center mb-4">
        <h1 className="text-2xl font-semibold tracking-wide mb-1">Math Challenge</h1>
        <span className="text-xs opacity-70">solve & score!</span>
      </div>

      <div className="bg-black/20 rounded-2xl p-4 mb-4">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <Trophy size={18} className="text-yellow-300" />
            <span className="font-semibold">Score: {score}</span>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-1 bg-orange-500/30 px-2 py-1 rounded-lg">
              <Zap size={14} className="text-orange-300" />
              <span className="text-sm font-semibold">{streak}x</span>
            </div>
          )}
        </div>
      </div>

      {question && (
        <div className="bg-gradient-to-br from-white/15 to-white/5 rounded-2xl p-6 mb-4 text-center">
          <div className="text-5xl font-bold mb-6 tracking-wider">
            {question.num1} {getOperatorSymbol(question.operation)} {question.num2} = ?
          </div>

          <input
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Your answer"
            className="w-full h-14 rounded-xl border-none px-4 text-2xl text-center bg-black/30 text-white placeholder-white/40 mb-4 shadow-inner"
            autoFocus
          />

          <button
            onClick={checkAnswer}
            className="w-full h-12 rounded-xl border-none text-lg font-semibold cursor-pointer text-white bg-gradient-to-r from-green-500 to-emerald-400 shadow-lg transition-all hover:scale-[1.02] active:scale-95"
          >
            Check Answer
          </button>
        </div>
      )}

      {feedback === 'correct' && (
        <div className="text-center py-3 bg-green-500/30 rounded-xl mb-2 animate-bounce">
          <div className="flex items-center justify-center gap-2">
            <Star size={20} className="text-yellow-300 fill-yellow-300" />
            <span className="text-lg font-semibold">Correct! +10 points</span>
            <Star size={20} className="text-yellow-300 fill-yellow-300" />
          </div>
        </div>
      )}

      {feedback === 'wrong' && (
        <div className="text-center py-3 bg-red-500/30 rounded-xl mb-2">
          <span className="text-lg font-semibold">Try again!</span>
        </div>
      )}

      <div className="text-center text-xs opacity-60 mt-4">
        Press Enter or click Check Answer to submit
      </div>
    </div>
  );
}

export default MathGame;
